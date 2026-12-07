/**
 * Official sources the site cites more than once, so a changed address is
 * fixed in one place. All are in Spanish unless noted. SINALEVI is the
 * State's legal database (Sistema Nacional de Legislación Vigente); its
 * pages show the consolidated text in force.
 */
const sinalevi = (norm: number, version: number) =>
  `https://sinalevi.go.cr/ResultadosNormativa/Informacion?param1=${norm}&param2=${version}&param3=1`;

export const sources = {
  barLookup: "https://www.abogados.or.cr/consultaagremiados/",
  barFaq: "https://www.abogados.or.cr/preguntas-frecuentes/",
  barFiscalia: "https://www.abogados.or.cr/fiscalia/",
  ethicsCode: "https://www.abogados.or.cr/wp-content/uploads/2025/11/Codigo-de-Deberes-Juridicos.pdf",
  feeDecreePdf: "https://www.abogados.or.cr/normativaCAB/arancel2019.pdf",
  feeDecree: sinalevi(88156, 145178),
  dnnLookup: "https://consulta.dnn.go.cr",
  dnnEventsFaq:
    "https://www.dnn.go.cr/preguntas-frecuentes/como-puedo-determinar-si-un-notario-estuvo-habilitado-o-inhabilitado-en-una",
  dnnFolioFaq:
    "https://www.dnn.go.cr/preguntas-frecuentes/como-puedo-confirmar-cual-notario-pertene-un-folio-de-papel-de-seguridad",
  dnnObsoletePaperFaq:
    "https://www.dnn.go.cr/preguntas-frecuentes/como-identifico-si-un-papel-de-seguridad-es-obsoleto",
  dnnComplaints: "https://www.dnn.go.cr/servicios-dnn/atencion-de-quejas-y-reportes-de-notarios",
  barLaw: sinalevi(3127, 113108),
  judiciaryLaw: sinalevi(33635, 151490),
  notarialCode: sinalevi(42683, 148303),
  civilCode: sinalevi(15437, 148770),
  constitution: sinalevi(871, 147492),
  vatLaw: sinalevi(32526, 150649),
  maritimeZoneLaw: sinalevi(32006, 131014),
  transferTaxLaw: sinalevi(13266, 89981),
  registryFeeLaw: sinalevi(31339, 33059),
  apostilleLaw: sinalevi(69794, 83990),
  apostilleConvention: sinalevi(69797, 83991),
  translationLaw: sinalevi(47529, 50429),
  hcchStatus: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
  hcchAuthority: "https://www.hcch.net/en/states/authorities/details3/?aid=903",
  registryOnline: "https://www.registronacional.go.cr/serviciosenlinea/index.htm",
} as const;
