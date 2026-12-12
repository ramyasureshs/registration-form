document.getElementById("enrollmentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let gender = document.getElementById("gender").value;
    let course = document.getElementById("course").value;
    let qualification = document.getElementById("qualification").value;
    let address = document.getElementById("address").value;

    document.getElementById("result").innerHTML =
        "<h3>Enrollment Successful!</h3>" +
        "Name: " + name + "<br>" +
        "Email: " + email + "<br>" +
        "Phone: " + phone + "<br>" +
        "Gender: " + gender + "<br>" +
        "Course: " + course + "<br>" +
        "Qualification: " + qualification + "<br>" +
        "Address: " + address;

});