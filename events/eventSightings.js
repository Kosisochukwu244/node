import {EventEmitter} from 'node:events'
import {createAlert} from '../utils/createAlert.js'

export const eventSightings = new EventEmitter()

eventSightings.on('sighting-added', createAlert)