function rregjistroStudentin(event) {
    event.preventDefault();
    console.log('Regjistrimi');

    let firstName = document.getElementById('fName').value;
    let lastName = document.getElementById('lName').value;

    console.log(firstName + ' ' + lastName);

    let studentData = {
        fName: firstName,
        lName: lastName
    };

    console.log(studentData);
}