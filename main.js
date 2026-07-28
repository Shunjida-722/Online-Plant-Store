function showdatetime() {
    let date = new Date();
    document.getElementById("datetime").innerHTML= date.toLocaleString();
    return true;
    }

showdatetime()
