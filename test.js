import sequelize from './clients/db.sequelize.mysql.js';
import { Authors, Books, Members } from './models/index.js';

await sequelize.sync({ force: true });

const author = await Authors.create({
    firstName: 'George',
    lastName: 'Orwell',
    email: 'orwell@mail.com'
});

const book = await Books.create({
    title: '1989',
    isbn: '1234567890123',
    authorId: author.id
});

const member = await Members.create({
    firstName: 'Maria',
    lastName: 'Smith',
    email: 'maria@mail.com'
});

await member.addBook(book);

console.log(author.getFullName());
console.log(member.isActive());
