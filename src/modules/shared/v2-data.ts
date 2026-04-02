export const mockUser = {
  id: 'user_1',
  email: 'admin@linkdecadastro.com',
  name: 'Administrador V2',
  role: 'SUPER_ADMIN',
};

export const mockCourses = [
  {
    id: 'course_1',
    title: 'Boas praticas de cadastro',
    slug: 'boas-praticas-cadastro',
    description: 'Fluxo inicial para inscricao e operacao de eventos.',
    status: 'ACTIVE',
    createdById: mockUser.id,
    creator: mockUser,
  },
  {
    id: 'course_2',
    title: 'Operacao de atendimento',
    slug: 'operacao-atendimento',
    description: 'Gestao de inbox, contatos e campanhas no modulo de chat.',
    status: 'DRAFT',
    createdById: mockUser.id,
    creator: mockUser,
  },
];

export const mockEvents = [
  {
    id: 'event_1',
    title: 'Encontro regional de produtores',
    slug: 'encontro-regional-produtores',
    description: 'Evento de demonstracao da nova V2.',
    status: 'ACTIVE',
    linkId: 'encontro-regional-produtores',
    createdById: mockUser.id,
    creator: mockUser,
  },
  {
    id: 'event_2',
    title: 'Capacitacao de equipe',
    slug: 'capacitacao-equipe',
    description: 'Treinamento para operacao administrativa.',
    status: 'INACTIVE',
    linkId: 'capacitacao-equipe',
    createdById: mockUser.id,
    creator: mockUser,
  },
];

export const mockConversations = [
  {
    id: 'conv_1',
    channelId: 'channel_1',
    providerUid: '5511999999999@s.whatsapp.net',
    contactName: 'Joao Silva',
    contactNumber: '5511999999999',
    status: 'OPEN',
    lastMessage: 'Ola, posso me inscrever hoje?',
    lastMessageAt: new Date().toISOString(),
    unreadCount: 2,
    attendanceMode: 'COPILOT',
  },
];

export const mockRegistrations = [
  {
    id: 'reg_1',
    eventId: 'event_1',
    userId: mockUser.id,
    municipalityId: 'municipality_limit_1',
    municipalityClassId: 'municipality_class_1',
    batchNumber: 1,
    name: 'Joao Silva',
    cpf: '12345678901',
    phone: '5511999999999',
    email: 'joao@example.com',
    cep: '01001000',
    locality: 'Centro',
    city: 'Sao Paulo',
    state: 'SP',
    participantType: 'PRODUTOR',
    otherType: null,
    pondCount: 2,
    waterArea: 12.5,
    status: 'CONFIRMED',
  },
];
