const { sequelize, Perfil, Usuario } = require('./models');

async function run() {
  const args = process.argv.slice(2);

  if (args[0] === 'migrate') {
    try {
      console.log('Sincronizando tabelas com o PostgreSQL...');
      await sequelize.sync({ force: true }); // Reseta e cria as tabelas limpas

      // Criar Perfis Padrão da Faculdade
      const prof = await Perfil.create({ nome: 'Professor' });
      const alun = await Perfil.create({ nome: 'Aluno' });

      // Criar usuário Admin inicial para possibilitar o primeiro login de teste
      await Usuario.create({
        nome: 'Secretaria Acadêmica',
        email: 'admin@faculdade.com',
        senha: 'adminfaculdade',
        perfilId: prof.id
      });

      console.log('Banco de dados da faculdade pronto e usuário admin@faculdade.com criado!');
      process.exit(0);
    } catch (e) {
      console.error(e);
      process.exit(1);
    }
  }
}

run();