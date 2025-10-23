//QUESTION NO 1------------------------------------------
 var firstName = prompt("Enter your first name:");
    var lastName = prompt("Enter your last name:");

    var fullName = firstName + " " + lastName;

    document.write("Hello, " + fullName + "! Welcome to our website 😊");
//QUESTION NO 2-----------------------------------------
   var mobile = prompt("Enter your favorite mobile phone model:");
    var length = mobile.length;

    document.write("My favorite phone is: " + mobile + "<br>");
    document.write("Length of string: " + length);
//QUESTION NO 3------------------------------------------
var word = "Pakistani";
    var index = word.indexOf("n");

    document.write("String: " + word + "<br>");
    document.write("Index of 'n': " + index);
//QUESTION NO 4-----------------------------------------
var text = "Hello World";
    var lastIndex = text.lastIndexOf("l");

    document.write("String: " + text + "<br>");
    document.write("Last index of 'l': " + lastIndex);
//QUESTION NO 5-----------------------------------------
   var word = "Pakistani";
    var char = word.charAt(3);

    document.write("String: " + word + "<br>");
    document.write("Character at index 3: " + char);
//QUESTION NO 6------------------------------------------
var firstName = prompt("Enter your first name:");
    var lastName = prompt("Enter your last name:");

    var fullName = firstName.concat(" ", lastName);

    document.write("Hello, " + fullName + "! Welcome 😊");
//QUESTION NO 7------------------------------------------
    var city = "Hyderabad";
    var newCity = city.replace("Hyder", "Islam");

    document.write("City: " + city + "<br>");
    document.write("After replacement: " + newCity);

//QUESTION NO 8------------------------------------------
   var message = "Ali and Sami are best friends. They play cricket and football together.";
    var newMessage = message.replace(/and/g, "&");

    document.write("Original Message: " + message + "<br><br>");
    document.write("Updated Message: " + newMessage);
//QUESTION NO 9------------------------------------------
 var str = "472";
    var num = Number(str);

    document.write("Value: " + str + "<br>");
    document.write("Type: " + typeof(str) + "<br><br>");
    document.write("Value: " + num + "<br>");
    document.write("Type: " + typeof(num));
//QUESTION NO 10------------------------------------------
 var input = prompt("Enter any text:");
    var upper = input.toUpperCase();

    document.write("User Input: " + input + "<br>");
    document.write("Upper case: " + upper);
//QUESTION NO 11--------------------------------------
 var input = prompt("Enter any text:");
    var firstChar = input.charAt(0).toUpperCase();
    var otherChars = input.slice(1).toLowerCase();
    var titleCase = firstChar + otherChars;

    document.write("User Input: " + input + "<br>");
    document.write("Title Case: " + titleCase);
//QUESTION NO 12--------------------------------------
var num = 35.36;
    var str = num.toString();
    var result = str.replace(".", "");

    document.write("Number: " + num + "<br>");
    document.write("Result: " + result);
//QUESTION NO 13--------------------------------------
 var username = prompt("Enter your username:");

    // Check if username contains any special character [@ . , !]
    for (var i = 0; i < username.length; i++) {
      var charCode = username.charCodeAt(i);

      if (charCode === 33 || charCode === 44 || charCode === 46 || charCode === 64) {
        alert("Please enter a valid username without special symbols [@ . , !]");
        username = prompt("Enter your username again:");
        break;
      }
    }

    document.write("Your username is: " + username);
//QUESTION NO 14--------------------------------------
 var A = ["cake", "apple pie", "cookie", "chips", "patties"];
    var userInput = prompt("Welcome to ABC Bakery. What do you want to order?");

    // Convert user input to lowercase to make search case-insensitive
    var searchItem = userInput.toLowerCase();

    // Find index of the item
    var index = A.indexOf(searchItem);

    if (index !== -1) {
      document.write(searchItem + " is <b>available</b> at index " + index + " in our bakery.");
    } else {
      document.write("We are sorry, " + searchItem + " is <b>not available</b> in our bakery.");
    }
//QUESTION NO 15--------------------------------------

    var password = prompt("Enter your password:");

    // Regular expression: at least one letter, one number, not starting with a number, 6+ characters
    var passwordPattern = /^(?!\d)[A-Za-z0-9]{6,}$/;

    if (passwordPattern.test(password)) {
      document.write("Valid Password ✅");
    } else {
      alert("Invalid password!\nYour password must:\n1. Contain letters and numbers\n2. Not start with a number\n3. Be at least 6 characters long");
      password = prompt("Please enter a valid password:");
      document.write("Your new password is: " + password);
    }


//QUESTION NO 16--------------------------------------

    var university = "University of Karachi";
    var arr = university.split(" ");

    document.write("Original String: " + university + "<br><br>");
    document.write("Array Elements:<br>");

    for (var i = 0; i < arr.length; i++) {
      document.write(arr[i] + "<br>");
    }


//QUESTION NO 17--------------------------------------

    var userInput = prompt("Enter any word:");
    var lastChar = userInput.charAt(userInput.length - 1);

    document.write("User Input: " + userInput + "<br>");
    document.write("Last Character: " + lastChar);
  
//QUESTION NO 18--------------------------------------
    var text = "The quick brown fox jumps over the lazy dog";
    var lowerText = text.toLowerCase(); // for case-insensitive match
    var count = (lowerText.match(/the/g) || []).length;

    document.write("Text: " + text + "<br>");
    document.write("There are " + count + " occurrence(s) of word 'the'.");
