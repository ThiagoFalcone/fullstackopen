// Uso:
//   node --env-file=.env mongo.js                 lista os contatos
//   node --env-file=.env mongo.js "Nome" 040-1234 adiciona um contato
const mongoose = require('mongoose')

const url = process.env.MONGODB_URI

if (!url) {
  console.log('Defina MONGODB_URI no arquivo .env')
  process.exit(1)
}

const [, , name, number] = process.argv

mongoose.set('strictQuery', false)

const personSchema = new mongoose.Schema({
  name: String,
  number: String
})

const Person = mongoose.model('Person', personSchema)

mongoose.connect(url)
  .then(() => {
    if (name && number) {
      const person = new Person({ name, number })

      return person.save().then(() => {
        console.log(`added ${name} number ${number} to phonebook`)
      })
    }

    return Person.find({}).then(persons => {
      console.log('phonebook:')
      persons.forEach(person => {
        console.log(`${person.name} ${person.number}`)
      })
    })
  })
  .catch(error => {
    console.log('erro:', error.message)
  })
  .finally(() => mongoose.connection.close())
