import {EventEmitter} from 'node:events'

const customerDetails = {
    name: 'kceee',
    email: 'test@gmail.com',
    phone: 309786
}

const emailRequestEmitter = new EventEmitter()

function generateEmail(customer) {
    console.log(`email generated for ${customer.email}`)

}

emailRequestEmitter.on('emailRequest', generateEmail)

emailRequestEmitter.emit('emailRequest', customerDetails)

 setTimeout(()=> {
    20
 })