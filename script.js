// Replace with your Google Web App URL
const scriptURL = "https://script.google.com/macros/s/AKfycby6HSWQaQVAjosBuuOASK8WOIHCVokb9vYKsVB17sRGe19sggqsU_DHVOZmo5OUma4J5A/exec";

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const formData = {
        name: this.name.value,
        email: this.email.value,
        message: this.message.value
    };

    fetch(scriptURL, {
        method: "POST",
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById("status").innerText = "Message Sent Successfully!";
        this.reset();
    })
    .catch(error => {
        document.getElementById("status").innerText = "Error sending message!";
    });
});
