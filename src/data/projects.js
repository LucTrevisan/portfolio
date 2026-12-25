/**
 * XR LAB — fonte única de dados do catálogo.
 *
 * Para adicionar uma experiência, acrescente um objeto em `projects`:
 *   1. imagem    → coloque o arquivo em /assets/projects/ (16:9, WebP).
 *                  Opcional: uma versão menor "<nome>-480.webp" em `imageSmall`.
 *                  Sem imagem? Use `image: null` — o card mostra um placeholder.
 *   2. title     → nome exibido.
 *   3. description
 *   4. url       → endereço público da aplicação (https).
 *   5. categories → chaves de `categories` abaixo (ex.: "vr", "ar", "webxr").
 *
 * Nenhuma outra alteração é necessária: linhas do catálogo, filtros, busca e
 * badges são gerados automaticamente a partir destes dados.
 *
 * Regra editorial: descreva apenas o que a aplicação realmente faz.
 */

/** Taxonomia. A ordem define a ordem das linhas do catálogo. */
export const categories = {
  'digital-twin': { label: 'Digital Twin', badge: 'DT', row: 'Digital Twins', aliases: ['gêmeo digital', 'digital twins', 'twin'] },
  vr: { label: 'Realidade Virtual', badge: 'VR', row: 'Realidade Virtual', aliases: ['vr', 'rv', 'virtual'] },
  ar: { label: 'Realidade Aumentada', badge: 'AR', row: 'Realidade Aumentada', aliases: ['ar', 'ra', 'aumentada'] },
  webxr: { label: 'WebXR', badge: 'WEBXR', row: 'WebXR', aliases: ['xr', 'web xr'] },
  iot: { label: 'IoT', badge: 'IoT', row: 'IoT & Monitoramento', aliases: ['internet das coisas', 'monitoramento', 'sensores', 'telemetria'] },
  web: { label: 'Aplicação Web', badge: 'WEB', row: 'Aplicações Web', aliases: ['site', 'sistema', 'app'] },
};

/** Chips de filtro. `category` filtra por categoria; `technology` por tecnologia. */
export const filters = [
  { id: 'vr', label: 'VR', category: 'vr' },
  { id: 'ar', label: 'AR', category: 'ar' },
  { id: 'webxr', label: 'WebXR', category: 'webxr' },
  { id: 'digital-twin', label: 'Digital Twin', category: 'digital-twin' },
  { id: 'iot', label: 'IoT', category: 'iot' },
  { id: 'babylon', label: 'Babylon.js', technology: 'Babylon.js' },
  { id: 'web', label: 'Web', category: 'web' },
];

/** Configuração geral do portal. */
export const site = {
  name: 'XR LAB',
  tagline: 'Experiências Imersivas',
  hero: {
    projectId: 'atlas', // projeto usado como imagem de destaque do Hero
    image: 'assets/hero/atlas.webp',
    imageSmall: 'assets/hero/atlas-720.webp',
  },
};

export const projects = [
  {
    id: 'atlas',
    title: 'ATLAS',
    subtitle: 'Gêmeo digital de braço robótico',
    description:
      'Gêmeo digital de um braço robótico em Babylon.js, com WebXR (hand tracking), comunicação MQTT e ESP32.',
    image: 'assets/projects/atlas.webp',
    imageSmall: 'assets/projects/atlas-480.webp',
    url: 'https://luctrevisan.github.io/atlas/',
    categories: ['digital-twin', 'vr', 'webxr', 'iot'],
    technologies: ['Babylon.js', 'WebXR', 'MQTT', 'ESP32'],
    tags: ['robótica', 'braço robótico', 'hand tracking', 'telemetria'],
    features: [
      'Controle das articulações: base, ombro, cotovelo, punho e garra',
      'Demonstração guiada em 6 etapas',
      'Telemetria e envio de comandos via MQTT para ESP32',
      'Controle do braço por rastreamento de mãos em VR',
      'Botão de parada de emergência',
    ],
    featured: true,
  },
  {
    id: 'furadeira',
    title: 'Furadeira XR',
    subtitle: 'Simulador de furadeira manual',
    description:
      'Simulador interativo WebXR de furadeira manual para treinamento industrial: transmissão por engrenagens, mandril e acionamento manual.',
    image: 'assets/projects/furadeira.webp',
    imageSmall: 'assets/projects/furadeira-480.webp',
    url: 'https://luctrevisan.github.io/furadeira/',
    categories: ['vr', 'webxr', 'iot', 'digital-twin'],
    technologies: ['Babylon.js', 'WebXR', 'ESP32', 'MQTT', 'WebSocket'],
    tags: ['treinamento', 'treinamento industrial', 'engrenagens', 'mandril'],
    features: [
      'Controle de rotação (0 a 3000 RPM), sentido e liga/desliga',
      'Vista explodida dos componentes',
      'Identificação de peças com nome, função e descrição',
      'Treinamento guiado em 5 etapas',
      'Conexão com ESP32 e sensores via MQTT ou WebSocket',
    ],
    compatibility: ['Desktop', 'Tablet', 'Meta Quest'],
    featured: true,
  },
  {
    id: 'assistente',
    title: 'Assistente',
    subtitle: 'ROMI D1250 XR',
    description:
      'Simulador de montagem e vista explodida do centro de usinagem CNC ROMI D1250, com modos de Realidade Virtual e Realidade Aumentada.',
    image: 'assets/projects/assistente.webp',
    imageSmall: 'assets/projects/assistente-480.webp',
    url: 'https://luctrevisan.github.io/assistente/',
    categories: ['vr', 'ar', 'webxr'],
    technologies: ['Babylon.js', 'WebXR'],
    tags: ['CNC', 'usinagem', 'centro de usinagem', 'montagem', 'mecatrônica'],
    features: [
      'Modos Livre e Explodido',
      'Controle do fator de explosão',
      'Acesso ao Manual do Operador',
      'Modo RV e Modo RA',
    ],
    featured: true,
  },
  {
    id: 'demo-one',
    title: 'Demo One',
    subtitle: 'Recursos do Babylon.js em RA/RV',
    description:
      'Demonstração de recursos do Babylon.js em Realidade Aumentada e Realidade Virtual, com modo de demonstração.',
    image: 'assets/projects/demo-one.webp',
    imageSmall: 'assets/projects/demo-one-480.webp',
    url: 'https://luctrevisan.github.io/demo_one/',
    categories: ['vr', 'ar', 'webxr'],
    technologies: ['Babylon.js', 'WebXR'],
    tags: ['demonstração', 'física', 'modelo 3D'],
    features: [
      'Entrada em RV e em RA',
      'Modo Demonstração',
      'Recursos navegáveis, como Modelo 3D, Física e Câmera',
    ],
  },
  {
    id: 'morsa-xr',
    title: 'Morsa XR',
    subtitle: 'Simulador de montagem de morsa',
    description:
      'Simulador de montagem de uma morsa com 15 componentes identificáveis, em modos livre, guiado e explodido, com suporte a VR.',
    image: 'assets/projects/morsa-xr.webp',
    imageSmall: 'assets/projects/morsa-xr-480.webp',
    url: 'https://luctrevisan.github.io/morsaxr/',
    categories: ['vr', 'webxr'],
    technologies: ['Babylon.js', 'WebXR'],
    tags: ['montagem', 'morsa', 'mecatrônica', 'componentes'],
    features: [
      'Modos Livre, Guiado e Explodido',
      'Ficha de cada peça: função, material, norma, torque, ferramenta e manutenção',
      'Contador de peças identificadas (15 componentes)',
      'Entrada em VR',
    ],
  },
  {
    id: 'moenda',
    title: 'Moenda XR',
    subtitle: 'Simulador de montagem de moenda',
    description:
      'Simulador de montagem de uma moenda, com identificação de peças, modos livre, guiado e explodido, em Realidade Virtual e Aumentada.',
    image: 'assets/projects/moenda.webp',
    imageSmall: 'assets/projects/moenda-480.webp',
    url: 'https://moenda.netlify.app/',
    categories: ['vr', 'ar', 'webxr'],
    technologies: ['Babylon.js', 'WebXR'],
    tags: ['montagem', 'moenda', 'mecatrônica', 'mancal', 'rolamento'],
    features: [
      'Modos Livre, Guiado (passo a passo) e Explodido',
      'Lista de peças identificadas',
      'Acesso ao desenho de montagem',
      'Entrada em RV e em RA',
    ],
  },
  {
    id: 'bomba-ra',
    title: 'Bomba RA',
    subtitle: 'Simulador de montagem de bomba',
    description:
      'Simulador de montagem de um conjunto de bomba com motor elétrico, com identificação de peças, modos livre, guiado e explodido, em RV e RA.',
    image: 'assets/projects/bomba-ra.webp',
    imageSmall: 'assets/projects/bomba-ra-480.webp',
    url: 'https://luctrevisan.github.io/bomba-ra/',
    categories: ['ar', 'vr', 'webxr'],
    technologies: ['Babylon.js', 'WebXR'],
    tags: ['montagem', 'bomba', 'motor elétrico', 'rotor', 'mecatrônica'],
    features: [
      'Modos Livre, Guiado (passo a passo) e Explodido',
      'Lista de peças identificadas',
      'Acesso ao desenho de montagem',
      'Entrada em RV e em RA',
    ],
    featured: true,
  },
  {
    id: 'mecmonitor',
    title: 'MecMonitor',
    subtitle: 'Digital twin · Manutenção preditiva',
    description:
      'Gêmeo digital da bomba centrífuga P-01 para manutenção preditiva, com telemetria de sensores via ESP32 e indicador de saúde do equipamento.',
    image: 'assets/projects/mecmonitor.webp',
    imageSmall: 'assets/projects/mecmonitor-480.webp',
    url: 'https://luctrevisan.github.io/mecmonitor/',
    categories: ['digital-twin', 'iot', 'vr', 'webxr'],
    technologies: ['Babylon.js', 'WebXR', 'ESP32', 'MQTT'],
    tags: ['manutenção preditiva', 'bomba centrífuga', 'sensores', 'telemetria', 'monitoramento'],
    features: [
      'Saúde do equipamento com limites normal, alerta e crítico',
      'Telemetria e histórico dos sensores',
      'Visualizações Normal, Sensores, Raio-X, Térmico e Câmera',
      'Entrada em VR',
    ],
    featured: true,
  },
  {
    id: 'kit-iot',
    title: 'Kit IoT',
    subtitle: 'Laboratório virtual do ESP32-C3 Mini',
    description:
      'Laboratório virtual 3D/WebXR do Kit IoT ESP32-C3 Mini: módulos, mapa de GPIOs e código de exemplo para Arduino IDE.',
    image: 'assets/projects/kit-iot.webp',
    imageSmall: 'assets/projects/kit-iot-480.webp',
    url: 'https://luctrevisan.github.io/kit_iot/',
    categories: ['iot', 'vr', 'ar', 'webxr'],
    technologies: ['Babylon.js', 'WebXR', 'ESP32'],
    tags: ['ESP32-C3', 'GPIO', 'Arduino', 'kit didático', 'Indústria 4.0', 'mecatrônica'],
    features: [
      '9 módulos com descrição técnica',
      'Mapa de 11 GPIOs',
      'Código de exemplo para Arduino IDE',
      'Vista explodida e tampa aberta/fechada',
    ],
    compatibility: [
      'Desktop, celular e tablet',
      'VR: Meta Quest (navegador do Quest)',
      'AR: Chrome no Android com ARCore ou Meta Quest 3/3S',
      'iPhone/iPad: sem WebXR no Safari',
    ],
  },
  {
    id: 'torno-cnc',
    title: 'Torno CNC XR',
    subtitle: 'Simulador de montagem e explosão',
    description:
      'Simulador de montagem e vista explodida de um torno CNC, com modos de Realidade Virtual e Realidade Aumentada.',
    image: 'assets/projects/torno-cnc.webp',
    imageSmall: 'assets/projects/torno-cnc-480.webp',
    url: 'https://luctrevisan.github.io/centur/',
    categories: ['vr', 'ar', 'webxr'],
    technologies: ['Babylon.js', 'WebXR'],
    tags: ['CNC', 'torno', 'usinagem', 'montagem', 'mecatrônica'],
    features: ['Modos Livre e Explodido', 'Controle do fator de explosão', 'Acesso ao Manual do Operador', 'Modo RV e Modo RA'],
  },
  {
    id: 'ev-bz4x',
    title: 'EV Experience · Toyota bZ4X',
    subtitle: 'Laboratório virtual de veículos elétricos',
    description:
      'Showroom 3D educacional que mostra como funciona um carro elétrico com dois motores (AWD): raio X, fluxo de energia, simulação e vista explodida.',
    image: 'assets/projects/eletrico.webp',
    imageSmall: 'assets/projects/eletrico-480.webp',
    url: 'https://luctrevisan.github.io/eletrico/',
    categories: ['vr', 'ar', 'webxr'],
    technologies: ['Babylon.js', 'WebXR', 'Vite'],
    tags: ['carro elétrico', 'veículo elétrico', 'automotiva', 'bateria', 'recarga'],
    features: [
      'Raio X com bateria, motores e inversores (peças internas ilustrativas)',
      'Fluxo de energia: aceleração, frenagem regenerativa e recarga CA/CC',
      'Vista explodida e portas que abrem',
      'Entrada em VR com controles ou mãos',
    ],
    featured: true,
  },
  {
    id: 'ev-dolphin',
    title: 'EV Experience · BYD Dolphin',
    subtitle: 'Laboratório virtual de veículos elétricos',
    description:
      'Versão do laboratório de veículos elétricos com o BYD Dolphin: conjunto motriz “8 em 1”, bateria Blade, raio X, fluxo de energia e vista explodida.',
    image: 'assets/projects/dolphin.webp',
    imageSmall: 'assets/projects/dolphin-480.webp',
    url: 'https://luctrevisan.github.io/dolphin/',
    categories: ['vr', 'ar', 'webxr'],
    technologies: ['Babylon.js', 'WebXR', 'Vite'],
    tags: ['carro elétrico', 'veículo elétrico', 'automotiva', 'bateria', 'recarga'],
    features: [
      'Raio X e painéis educativos de cada componente (peças internas ilustrativas)',
      'Fluxo de energia: aceleração, frenagem regenerativa e recarga CA/CC',
      'Vista explodida e portas que abrem',
      'Em RA, carro em tamanho real ou maquete 1:4',
    ],
  },
  {
    id: 'lathevision',
    title: 'LatheVision',
    subtitle: 'Monitoramento do torno ROMI T 350',
    description:
      'Laboratório 3D de monitoramento e diagnóstico do torno ROMI T 350: nível de óleo, corrente, vibração e rotação, ao vivo, em simulação ou em sessões gravadas.',
    image: 'assets/projects/tormax30.webp',
    imageSmall: 'assets/projects/tormax30-480.webp',
    url: 'https://luctrevisan.github.io/tormax30/',
    categories: ['digital-twin', 'iot', 'vr', 'ar', 'webxr'],
    technologies: ['Babylon.js', 'WebXR', 'MQTT', 'ESP32', 'WebSocket'],
    tags: ['torno', 'usinagem', 'sensores', 'telemetria', 'manutenção', 'diagnóstico'],
    features: [
      'Modos Ao vivo, Simulação e Histórico',
      'Leituras nos próprios sensores, com estados normal, atenção e alarme',
      'Identificação dos componentes do torno',
      'Apresentação 360° guiada',
      'Entrada em RV e em RA',
    ],
    featured: true,
  },
  {
    id: 'lathevision-360',
    title: 'LatheVision 360°',
    subtitle: 'Tour pelo torno Romi instrumentado',
    description:
      'Tour em imagens 360° pelo torno Romi do SENAI, com pontos interativos que explicam cada sensor instalado na lateral e no painel elétrico.',
    image: 'assets/projects/lathevision.webp',
    imageSmall: 'assets/projects/lathevision-480.webp',
    url: 'https://luctrevisan.github.io/lathevision/',
    categories: ['web'],
    technologies: ['Three.js', 'JavaScript'],
    tags: ['torno', 'usinagem', 'tour 360', 'sensores', 'encoder', 'ultrassônico', 'corrente'],
    features: [
      'Duas cenas: lateral do torno e painel elétrico',
      'Ficha técnica, função e funcionamento de cada sensor',
      'Encoder, ultrassônico HC-SR04 e sensor de corrente SCT-013',
    ],
  },
  {
    id: 'nexus-atlas',
    title: 'NEXUS ATLAS · SynchroArm',
    subtitle: 'Laboratório de robótica imersiva',
    description:
      'Gêmeo digital de um braço robótico de 5 eixos em um laboratório virtual, com treinamento guiado, controle por mãos no Meta Quest e integração com o braço físico.',
    image: 'assets/projects/nexus-atlas.webp',
    imageSmall: 'assets/projects/nexus-atlas-480.webp',
    url: 'https://jaovoliveira.github.io/Projeto/',
    categories: ['digital-twin', 'vr', 'webxr', 'iot'],
    technologies: ['A-Frame', 'WebXR', 'MQTT', 'ESP32'],
    tags: ['robótica', 'braço robótico', 'hand tracking', 'treinamento', 'mecatrônica'],
    features: [
      'Modos Exploração, Treinamento e Operação',
      'Treinamento guiado em 7 etapas',
      'Controle dos eixos J1 a J5 e parada de emergência',
      'Comunicação com o braço físico (ESP32-C3 Mini) via MQTT',
    ],
    featured: true,
  },
  {
    id: 'cubotino',
    title: 'CUBOTino Web',
    subtitle: 'Robô que resolve o cubo mágico',
    description:
      'Resolve o cubo mágico no navegador e mostra, em 3D, cada movimento do robô CUBOTino. Lê o cubo pela webcam e pode comandar o robô real com ESP32.',
    image: 'assets/projects/cubotino.webp',
    imageSmall: 'assets/projects/cubotino-480.webp',
    url: 'https://luctrevisan.github.io/cubo_senai/',
    categories: ['vr', 'ar', 'webxr', 'iot'],
    technologies: ['Babylon.js', 'WebXR', 'ESP32', 'Web Serial'],
    tags: ['robótica', 'cubo mágico', 'rubik', 'visão computacional', 'webcam'],
    features: [
      'Leitura das faces pela webcam ou montagem manual do cubo',
      'Solução passo a passo com animação do robô',
      'Envio dos movimentos ao robô real pela porta serial',
      'Entrada em AR e em VR',
    ],
    compatibility: ['Navegador com WebGL (desktop e mobile)', 'AR: Chrome no Android', 'VR: navegador do Meta Quest', 'Robô real: Chrome ou Edge no computador'],
  },
  {
    id: 'cubotino-3d',
    title: 'Cubotino 3D',
    subtitle: 'Visualizador 3D e AR do robô',
    description:
      'Visualizador interativo do robô que resolve o cubo mágico: 18 peças identificadas, vista explodida e Realidade Aumentada no celular.',
    image: 'assets/projects/cubotino-3d.webp',
    imageSmall: 'assets/projects/cubotino-3d-480.webp',
    url: 'https://luischiesse-source.github.io/cubotino/',
    categories: ['ar', 'webxr'],
    technologies: ['WebGL', 'WebXR', 'JavaScript'],
    tags: ['robótica', 'cubo mágico', 'rubik', 'componentes', 'servo', 'ESP32'],
    features: [
      'Lista de 18 peças, com destaque e aproximação ao tocar',
      'Vista explodida com controle de explosão',
      'Movimentos de abrir a tampa e girar o suporte do cubo',
      'Visualização em AR',
    ],
    compatibility: ['Navegador com WebGL (desktop e mobile)', 'AR: Chrome no Android'],
  },
  {
    id: 'silhueta-eva',
    title: 'Silhueta EVA',
    subtitle: 'Da foto ao corte a laser',
    description:
      'Transforma a foto das ferramentas sobre uma folha de papel em um arquivo DXF ou SVG em escala real, pronto para cortar o EVA da gaveta a laser.',
    image: 'assets/projects/silhueta-eva.webp',
    imageSmall: 'assets/projects/silhueta-eva-480.webp',
    url: 'https://luctrevisan.github.io/silhueta-eva/',
    categories: ['web'],
    technologies: ['OpenCV.js', 'JavaScript'],
    tags: ['visão computacional', 'corte a laser', 'DXF', 'SVG', 'ferramentas', '5S'],
    features: [
      'Correção de perspectiva e escala pela folha A4, A3 ou Carta',
      'Folga e recorte para o dedo ajustáveis',
      'Remoção de sombras da foto',
      'Processamento no próprio aparelho: a foto não é enviada',
    ],
    compatibility: ['Navegador atualizado (celular ou computador)'],
  },
  {
    id: 'nutrismart',
    title: 'NutriSmart',
    subtitle: 'Nutrição explicada de forma simples',
    description:
      'Plataforma de nutrição com banco de alimentos da Tabela TACO e análise de rótulos explicada. O endereço público é uma versão demonstrativa.',
    image: 'assets/projects/nutrismart.webp',
    imageSmall: 'assets/projects/nutrismart-480.webp',
    url: 'https://luctrevisan.github.io/nutrismart/',
    categories: ['web'],
    technologies: ['Symfony', 'PHP', 'MySQL', 'Tailwind CSS'],
    tags: ['nutrição', 'alimentos', 'saúde', 'rótulos', 'TACO'],
    features: [
      'Catálogo de alimentos com dados da Tabela TACO',
      'Produtos com análise do rótulo explicada',
      'Na versão completa: cadastro, diário alimentar e meta diária',
    ],
    compatibility: ['Navegador atualizado (celular ou computador)'],
  },
  {
    id: 'celebra-saber',
    title: 'Celebra Saber 26',
    subtitle: 'Professor que humaniza o futuro',
    description:
      'Site do evento Celebra Saber 26, do SESI SENAI, com fotos e vídeos da celebração dedicada aos professores.',
    image: 'assets/projects/saber.webp',
    imageSmall: 'assets/projects/saber-480.webp',
    url: 'https://luctrevisan.github.io/saber/',
    categories: ['web'],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    tags: ['evento', 'educação', 'professores', 'site institucional'],
    features: ['Galeria de momentos do evento', 'Vídeos da celebração', 'QR code para compartilhar a página'],
    compatibility: ['Navegador atualizado (celular ou computador)'],
  },
];
