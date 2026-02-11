import Authors from './Authors.js';
import Books from './Books.js';
import Members from './Members.js';
import Borrowings from './Borrowings.js';


Authors.hasMany(Books, { foreignKey: 'authorId' });
Books.belongsTo(Authors, { foreignKey: 'authorId' });


Books.belongsToMany(Members, { through: Borrowings });
Members.belongsToMany(Books, { through: Borrowings });

export { Authors, Books, Members, Borrowings };
