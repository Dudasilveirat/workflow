-- Dados iniciais para o banco de dados

-- Inserir usuário de teste
INSERT INTO users (name, email, password, phone, experience, skills)
VALUES (
    'Maria Silva',
    'maria@example.com',
    '123456',
    '(11) 99999-9999',
    '15 anos de experiência na área administrativa',
    'Gestão, Organização, Atendimento ao Cliente'
) ON CONFLICT (email) DO NOTHING;

-- Inserir oportunidades de exemplo
INSERT INTO opportunities (title, company, location, type, salary, description, requirements)
VALUES
    (
        'Assistente Administrativo',
        'Tech Solutions',
        'São Paulo, SP',
        'Presencial',
        'R$ 3.500 - R$ 4.500',
        'Buscamos profissional para atuar na área administrativa com foco em organização e gestão de processos.',
        'Experiência em área administrativa, conhecimento em Excel, boa comunicação.'
    ),
    (
        'Coordenador de Operações',
        'Inovação Digital',
        'Rio de Janeiro, RJ',
        'Híbrido',
        'R$ 5.000 - R$ 7.000',
        'Oportunidade para coordenar operações administrativas e equipes.',
        'Experiência em gestão de equipes, formação superior, liderança.'
    ),
    (
        'Analista Administrativo',
        'Global Corp',
        'Belo Horizonte, MG',
        'Remoto',
        'R$ 4.000 - R$ 5.500',
        'Vaga para analista com foco em processos administrativos e melhoria contínua.',
        'Experiência em análise de processos, conhecimento em ferramentas de gestão.'
    ),
    (
        'Gerente Administrativo',
        'StartupTech',
        'São Paulo, SP',
        'Presencial',
        'R$ 6.000 - R$ 8.000',
        'Gerência da área administrativa com foco em eficiência e inovação.',
        'Experiência em gestão, formação superior em Administração ou áreas afins.'
    ),
    (
        'Assistente de Recursos Humanos',
        'People First',
        'Curitiba, PR',
        'Híbrido',
        'R$ 3.800 - R$ 4.800',
        'Atuação na área de RH com foco em recrutamento e seleção.',
        'Experiência em RH, conhecimento em processos de recrutamento.'
    )
ON CONFLICT DO NOTHING;

