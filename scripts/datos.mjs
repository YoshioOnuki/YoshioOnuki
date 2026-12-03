// Actividad del usuario en GitHub, leída con la API GraphQL.
//
// Con el GITHUB_TOKEN de Actions se ve lo mismo que muestra el perfil
// público: las contribuciones privadas cuentan solo si el usuario tiene
// activada la opción «Private contributions» en su perfil.

const API = 'https://api.github.com/graphql';
const CALENDARIO = 'contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }';
const UN_DIA = 86_400_000;

async function consulta(token, query, variables) {
  const respuesta = await fetch(API, {
    method: 'POST',
    headers: {
      Authorization: `bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'perfil-terminal',
    },
    body: JSON.stringify({ query, variables }),
  });
  if (!respuesta.ok) throw new Error(`GitHub respondió ${respuesta.status}: ${await respuesta.text()}`);
  const json = await respuesta.json();
  if (json.errors) throw new Error(`GitHub: ${json.errors.map((e) => e.message).join('; ')}`);
  return json.data;
}

const seguidos = (a, b) => Date.parse(b) - Date.parse(a) === UN_DIA;

export async function actividad(usuario, token) {
  if (!token) {
    throw new Error('Falta GITHUB_TOKEN. En local: GITHUB_TOKEN=$(gh auth token) node scripts/perfil.mjs dist');
  }

  const { user } = await consulta(
    token,
    `query($login: String!) { user(login: $login) { createdAt contributionsCollection { ${CALENDARIO} } } }`,
    { login: usuario }
  );

  // El calendario por defecto cubre solo el último año; la racha más larga
  // necesita todos los años desde que se creó la cuenta (uno por consulta).
  const ahora = new Date();
  const creado = new Date(user.createdAt);
  const anios = [];
  for (let a = creado.getUTCFullYear(); a <= ahora.getUTCFullYear(); a++) {
    const desde = a === creado.getUTCFullYear() ? creado : new Date(Date.UTC(a, 0, 1));
    const hasta = a === ahora.getUTCFullYear() ? ahora : new Date(Date.UTC(a, 11, 31, 23, 59, 59));
    anios.push(`a${a}: contributionsCollection(from: "${desde.toISOString()}", to: "${hasta.toISOString()}") { ${CALENDARIO} }`);
  }
  const historia = await consulta(token, `query($login: String!) { user(login: $login) { ${anios.join(' ')} } }`, {
    login: usuario,
  });

  // Un día puede venir en dos calendarios (bordes de año): vale el mayor.
  const dias = new Map();
  for (const coleccion of Object.values(historia.user)) {
    for (const semana of coleccion.contributionCalendar.weeks) {
      for (const { date, contributionCount } of semana.contributionDays) {
        dias.set(date, Math.max(dias.get(date) ?? 0, contributionCount));
      }
    }
  }
  const fechas = [...dias.keys()].sort();

  let rachaMax = 0;
  let corrida = 0;
  fechas.forEach((fecha, i) => {
    if (dias.get(fecha) === 0) {
      corrida = 0;
      return;
    }
    corrida = i > 0 && seguidos(fechas[i - 1], fecha) ? corrida + 1 : 1;
    rachaMax = Math.max(rachaMax, corrida);
  });

  // Hoy todavía no termina: si va en cero, la racha se cuenta desde ayer.
  let i = fechas.length - 1;
  if (i >= 0 && dias.get(fechas[i]) === 0) i--;
  let rachaActual = 0;
  while (i >= 0 && dias.get(fechas[i]) > 0 && (rachaActual === 0 || seguidos(fechas[i], fechas[i + 1]))) {
    rachaActual++;
    i--;
  }

  const numero = new Intl.NumberFormat('es-PE');
  const plural = new Intl.PluralRules('es');
  const enDias = (n) => `${numero.format(n)} ${plural.select(n) === 'one' ? 'día' : 'días'}`;

  return {
    total: numero.format(user.contributionsCollection.contributionCalendar.totalContributions),
    rachaActual: enDias(rachaActual),
    rachaMax: enDias(rachaMax),
    actualizado: new Intl.DateTimeFormat('es-PE', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'America/Lima',
    }).format(ahora),
  };
}
