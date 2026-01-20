-- Tabela para Versionamento dos Termos (Termos de Uso, Política de Privacidade, etc)
CREATE TABLE legal_terms (
    id BIGSERIAL PRIMARY KEY,
    type VARCHAR(50) NOT NULL, -- e.g., 'TERMS_OF_USE', 'PRIVACY_POLICY'
    version VARCHAR(20) NOT NULL, -- e.g., '1.0', '1.1'
    content TEXT, -- Opcional: Conteúdo do termo naquele momento (snapshot)
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    effective_at TIMESTAMP -- Quando entrou em vigor
);

-- Tabela para Auditoria de Aceite (Quem, Quando, Onde e O Que)
CREATE TABLE user_term_acceptances (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id),
    legal_term_id BIGINT NOT NULL REFERENCES legal_terms(id),
    accepted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ip_address VARCHAR(45), -- IPv4 ou IPv6
    user_agent TEXT, -- Navegador/Dispositivo usado no aceite
    
    CONSTRAINT uk_user_term_version UNIQUE (user_id, legal_term_id)
);

-- Índices para performance em buscas de auditoria
CREATE INDEX idx_acceptances_user ON user_term_acceptances(user_id);
CREATE INDEX idx_acceptances_date ON user_term_acceptances(accepted_at);

-- Inserir Termos Iniciais (V1.0) com texto real
INSERT INTO legal_terms (type, version, content, effective_at) VALUES 
('TERMS_OF_USE', '1.0', 
'1. Visão Geral: Ao acessar o Refúgio dos Exilados, você concorda com estes termos. 
2. Aviso de Risco (Disclaimer): O conteúdo é estritamente EDUCACIONAL. RMT pode violar Termos de Serviço de jogos. Não somos afiliados a desenvolvedoras. Você assume 100% do risco de banimentos. 
3. Propriedade Intelectual: Proibida a revenda ou compartilhamento (pirataria). 
4. Garantia: 7 dias incondicionais (Art. 49 CDC). 
5. Auditoria: Registramos IP e logs para segurança.', 
CURRENT_TIMESTAMP),

('PRIVACY_POLICY', '1.0', 
'1. Compromisso LGPD: Proteção total conforme Lei 13.709/2018. 
2. Dados Coletados: Identificação (Nome, Email, CPF), Navegação (IP, Logs para auditoria), Pagamento (Processado externamente). 
3. Finalidade: Acesso ao curso, prevenção de fraudes, cumprimento legal. 
4. Direitos: Solicite acesso ou exclusão via legal@refugiodosexilados.com.', 
CURRENT_TIMESTAMP);
