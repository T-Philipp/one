import firebase from '../../firebase'

export default (type = 'create', newValue, oldValue) => {
  console.log('type', type)
  console.log('old', oldValue)
  console.log('new', newValue)
  return true
}
