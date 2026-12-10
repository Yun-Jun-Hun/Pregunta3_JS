const DEPARTMENT_BY_DOMAIN = {
  "unmsm.edu.pe": "Lima",
  "pucp.edu.pe": "Lima",
  "upch.edu.pe": "Lima",
  "uni.edu.pe": "Lima",
  "lamolina.edu.pe": "Lima",
  "ulima.edu.pe": "Lima",
  "up.edu.pe": "Lima",
  "usil.edu.pe": "Lima",
  "upc.edu.pe": "Lima",
  "urp.edu.pe": "Lima",
  "usmp.edu.pe": "Lima",
  "unfv.edu.pe": "Lima",
  "ucsur.edu.pe": "Lima",
  "esan.edu.pe": "Lima",
  "utp.edu.pe": "Lima",
  "uwiener.edu.pe": "Lima",
  "ucss.edu.pe": "Lima",
  "unsa.edu.pe": "Arequipa",
  "ucsm.edu.pe": "Arequipa",
  "ucsp.edu.pe": "Arequipa",
  "unsaac.edu.pe": "Cusco",
  "uandina.edu.pe": "Cusco",
  "unitru.edu.pe": "La Libertad",
  "upao.edu.pe": "La Libertad",
  "udep.edu.pe": "Piura",
  "unp.edu.pe": "Piura",
  "unap.edu.pe": "Puno",
  "uncp.edu.pe": "Junín",
  "unjbg.edu.pe": "Tacna",
  "unc.edu.pe": "Cajamarca",
  "unprg.edu.pe": "Lambayeque",
  "usat.edu.pe": "Lambayeque",
  "unsm.edu.pe": "San Martín",
  "ucp.edu.pe": "Loreto",
  "unu.edu.pe": "Ucayali",
  "unheval.edu.pe": "Huánuco",
  "unas.edu.pe": "Huánuco",
  "unsch.edu.pe": "Ayacucho",
  "unamba.edu.pe": "Apurímac",
  "unasam.edu.pe": "Áncash",
  "untumbes.edu.pe": "Tumbes",
  "undac.edu.pe": "Pasco",
  "unica.edu.pe": "Ica",
  "unh.edu.pe": "Huancavelica",
  "untrm.edu.pe": "Amazonas",
  "unam.edu.pe": "Moquegua",
  "unamad.edu.pe": "Madre de Dios",
};

const DEPARTMENT_BY_NAME = [
  ["Lima", ["universidad nacional mayor de san marcos", "pontificia universidad catolica del peru", "universidad peruana cayetano heredia", "universidad nacional de ingenieria", "universidad nacional agraria la molina", "universidad de lima", "universidad del pacifico", "universidad san ignacio de loyola", "universidad peruana de ciencias aplicadas", "universidad ricardo palma", "universidad de san martin de porres", "universidad nacional federico villarreal", "universidad cientifica del sur", "universidad esan"]],
  ["Arequipa", ["universidad nacional de san agustin", "universidad catolica de santa maria", "universidad catolica san pablo"]],
  ["Cusco", ["universidad nacional de san antonio abad del cusco", "universidad andina del cusco"]],
  ["La Libertad", ["universidad nacional de trujillo", "universidad privada antenor orrego"]],
  ["Piura", ["universidad nacional de piura", "universidad de piura"]],
  ["Puno", ["universidad nacional del altiplano"]],
  ["Junín", ["universidad nacional del centro del peru"]],
  ["Tacna", ["universidad nacional jorge basadre grohmann"]],
  ["Cajamarca", ["universidad nacional de cajamarca", "universidad nacional autonoma de chota"]],
  ["Lambayeque", ["universidad nacional pedro ruiz gallo", "universidad catolica santo toribio de mogrovejo"]],
  ["San Martín", ["universidad nacional de san martin"]],
  ["Loreto", ["universidad nacional de la amazonia peruana", "universidad cientifica del peru"]],
  ["Ucayali", ["universidad nacional de ucayali", "universidad nacional intercultural de la amazonia"]],
  ["Huánuco", ["universidad nacional hermilio valdizan", "universidad nacional agraria de la selva"]],
  ["Ayacucho", ["universidad nacional de san cristobal de huamanga", "universidad nacional autonoma de huanta"]],
  ["Apurímac", ["universidad nacional micaela bastidas", "universidad nacional jose maria arguedas"]],
  ["Áncash", ["universidad nacional santiago antunez de mayolo", "universidad nacional del santa"]],
  ["Tumbes", ["universidad nacional de tumbes"]],
  ["Pasco", ["universidad nacional daniel alcides carrion"]],
  ["Ica", ["universidad nacional san luis gonzaga"]],
  ["Huancavelica", ["universidad nacional de huancavelica", "universidad nacional autonoma de tayacaja"]],
  ["Amazonas", ["universidad nacional toribio rodriguez de mendoza"]],
  ["Moquegua", ["universidad nacional de moquegua"]],
  ["Madre de Dios", ["universidad nacional amazonica de madre de dios"]],
];

function normalize(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es")
    .trim();
}

export function getUniversityDepartment(university) {
  const apiDepartment = university["state-province"]?.trim();
  if (apiDepartment) return apiDepartment;

  for (const domain of university.domains ?? []) {
    const normalizedDomain = normalize(domain).replace(/^www\./, "");
    const department = DEPARTMENT_BY_DOMAIN[normalizedDomain];
    if (department) return department;
  }

  const universityName = normalize(university.name ?? "");
  const match = DEPARTMENT_BY_NAME.find(([, names]) =>
    names.some((name) => universityName.includes(name)),
  );

  return match?.[0] ?? "";
}
