function checkCredentials()
/*this function will house all the validation rules for our form*/
{
    var first = document.getElementById("firstName").value;
    var last = document.getElementById("lastName").value;
    var zip = document.getElementById("zipCode").value;
    var pw = document.getElementById("password").value;
    /*variables created for each individual credential using getElementById. .value is the exact value the user input */

    var fullName = first + last;
    /* In order to meet the criteria of full name not exceeding 20 characters, an additional variable is set up, yay math!*/

    if ((fullName.length > 20) || (fullName.length < 4))
    {
        document.getElementById("status").innerHTML = "Invalid name, please try again";
    }
    /*If the full name length is greater than 20 OR less than 4, an error message will occur and the user cannot progress to the secret message*/

    else if ((zip < 10000) || (zip > 99999))
    {
        document.getElementById("status").innerHTML = "Invalid ZIP code, please try again";
    }
    /*If the name criteria were met but the ZIP code criteria is not, the user cannot progress. 
    I am not sure if there was a better way to do this, but my rule states an error will occur if the ZIP code is less than 10000 or greater than 99999.
    This ensures the user will only be able to progress if their ZIP code is 5 digits. */

    else if (pw != "sealion")
    {
       document.getElementById("status").innerHTML = "Invalid password, please try again";
    }
    /*If the previous credentials were met but the user has the incorrect password, they may not progress and will receive an error message*/

    else
    {
        document.getElementById("status").innerHTML = "User credentials have been validated";
        location.replace("https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1");
    }
    /*Finally, if and only if all conditions are satisfied, the user will progress to the site with the secret message... I am sorry in advance!*/
}

