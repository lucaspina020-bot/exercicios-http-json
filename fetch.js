fetch('https://reqres.in/api/unknown', {
  method: 'GET'
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error))
