 function too() {
        var nam = document.getElementById("nam").value;
        var ema = document.getElementById("ema").value;
        var pas = document.getElementById("pas").value;

        document.getElementById("name").innerHTML = "";
        document.getElementById("email").innerHTML = "";
        document.getElementById("pass").innerHTML = "";

        if (nam == "") {
          document.getElementById("name").innerHTML = "Name is required!";
          return false;
        }
        if (nam.length < 6 || nam.length > 15) {
          document.getElementById("name").innerHTML =
            "NAME must be between 6 and 15 characters!";
            return false;
        }

        if (ema == "") {
          document.getElementById("email").innerHTML = "Email is required!";
          return false;
        } 

        if (pas == "") {
          document.getElementById("pass").innerHTML = "Password is required!";
          return false;
        }
        if (pas.length < 8 || pas.length > 20) {
          document.getElementById("pass").innerHTML =
            "Password must be between 8 and 20 characters!";
          return false;
        }
        return true;
      }
