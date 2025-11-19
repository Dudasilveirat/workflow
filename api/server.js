require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { query } = require('./database/db');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Rotas de autenticação
app.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await query(
      'SELECT id, name, email, phone, experience, skills, created_at as "createdAt", updated_at as "updatedAt" FROM users WHERE email = $1 AND password = $2',
      [email, password]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Credenciais inválidas' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

app.post('/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Verificar se email já existe
    const existingUser = await query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({ message: 'E-mail já cadastrado' });
    }

    // Criar novo usuário
    const result = await query(
      'INSERT INTO users (name, email, password, phone, experience, skills) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, name, email, phone, experience, skills, created_at as "createdAt", updated_at as "updatedAt"',
      [name, email, password, '', '', '']
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Erro no registro:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Rotas de usuários
app.get('/users', async (req, res) => {
  try {
    const result = await query(
      'SELECT id, name, email, phone, experience, skills, created_at as "createdAt", updated_at as "updatedAt" FROM users'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Erro ao buscar usuários:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

app.get('/users/:id', async (req, res) => {
  try {
    const result = await query(
      'SELECT id, name, email, phone, experience, skills, created_at as "createdAt", updated_at as "updatedAt" FROM users WHERE id = $1',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Erro ao buscar usuário:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

app.put('/users/:id', async (req, res) => {
  try {
    const { name, email, phone, experience, skills } = req.body;
    const id = req.params.id;

    // Verificar se usuário existe
    const existingUser = await query('SELECT id FROM users WHERE id = $1', [id]);
    if (existingUser.rows.length === 0) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    // Atualizar usuário
    const result = await query(
      'UPDATE users SET name = COALESCE($1, name), email = COALESCE($2, email), phone = COALESCE($3, phone), experience = COALESCE($4, experience), skills = COALESCE($5, skills) WHERE id = $6 RETURNING id, name, email, phone, experience, skills, created_at as "createdAt", updated_at as "updatedAt"',
      [name, email, phone, experience, skills, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Erro ao atualizar usuário:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Rotas de oportunidades
app.get('/opportunities', async (req, res) => {
  try {
    const result = await query(
      'SELECT id, title, company, location, type, salary, description, requirements, created_at as "createdAt", updated_at as "updatedAt" FROM opportunities ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Erro ao buscar oportunidades:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

app.get('/opportunities/:id', async (req, res) => {
  try {
    const result = await query(
      'SELECT id, title, company, location, type, salary, description, requirements, created_at as "createdAt", updated_at as "updatedAt" FROM opportunities WHERE id = $1',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Oportunidade não encontrada' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Erro ao buscar oportunidade:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

app.post('/opportunities', async (req, res) => {
  try {
    const { title, company, location, type, salary, description, requirements } = req.body;
    const result = await query(
      'INSERT INTO opportunities (title, company, location, type, salary, description, requirements) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id, title, company, location, type, salary, description, requirements, created_at as "createdAt", updated_at as "updatedAt"',
      [title, company, location, type, salary, description, requirements]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Erro ao criar oportunidade:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Rotas de candidaturas
app.get('/applications', async (req, res) => {
  try {
    const { userId, opportunityId } = req.query;
    let sql = 'SELECT id, user_id as "userId", opportunity_id as "opportunityId", status, created_at as "createdAt", updated_at as "updatedAt" FROM applications WHERE 1=1';
    const params = [];
    let paramCount = 1;

    if (userId) {
      sql += ` AND user_id = $${paramCount}`;
      params.push(userId);
      paramCount++;
    }

    if (opportunityId) {
      sql += ` AND opportunity_id = $${paramCount}`;
      params.push(opportunityId);
      paramCount++;
    }

    sql += ' ORDER BY created_at DESC';

    const result = await query(sql, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Erro ao buscar candidaturas:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

app.get('/applications/:id', async (req, res) => {
  try {
    const result = await query(
      'SELECT id, user_id as "userId", opportunity_id as "opportunityId", status, created_at as "createdAt", updated_at as "updatedAt" FROM applications WHERE id = $1',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Candidatura não encontrada' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Erro ao buscar candidatura:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

app.post('/applications', async (req, res) => {
  try {
    const { userId, opportunityId, status = 'pending' } = req.body;

    // Verificar se já existe candidatura
    const existing = await query(
      'SELECT id FROM applications WHERE user_id = $1 AND opportunity_id = $2',
      [userId, opportunityId]
    );

    if (existing.rows.length > 0) {
      return res.status(400).json({ message: 'Candidatura já existe' });
    }

    const result = await query(
      'INSERT INTO applications (user_id, opportunity_id, status) VALUES ($1, $2, $3) RETURNING id, user_id as "userId", opportunity_id as "opportunityId", status, created_at as "createdAt", updated_at as "updatedAt"',
      [userId, opportunityId, status]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Erro ao criar candidatura:', error);
    if (error.code === '23503') {
      return res.status(400).json({ message: 'Usuário ou oportunidade não encontrado' });
    }
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

app.put('/applications/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const id = req.params.id;

    const result = await query(
      'UPDATE applications SET status = COALESCE($1, status) WHERE id = $2 RETURNING id, user_id as "userId", opportunity_id as "opportunityId", status, created_at as "createdAt", updated_at as "updatedAt"',
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Candidatura não encontrada' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Erro ao atualizar candidatura:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

app.delete('/applications/:id', async (req, res) => {
  try {
    const result = await query(
      'DELETE FROM applications WHERE id = $1 RETURNING id',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Candidatura não encontrada' });
    }

    res.status(204).send();
  } catch (error) {
    console.error('Erro ao deletar candidatura:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Health check
app.get('/health', async (req, res) => {
  try {
    await query('SELECT 1');
    res.json({ 
      status: 'ok', 
      database: 'connected',
      timestamp: new Date().toISOString() 
    });
  } catch (error) {
    res.status(503).json({ 
      status: 'error', 
      database: 'disconnected',
      timestamp: new Date().toISOString() 
    });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📡 API disponível em http://localhost:${PORT}`);
  console.log(`🗄️  Banco de dados: ${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || 5432}`);
});
