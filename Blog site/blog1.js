 function addComment() {
      const name = document.getElementById("name").value.trim();
      const comment = document.getElementById("comment").value.trim();
      const display = document.getElementById("comments-display");

      if (name === "" || comment === "") {
        alert("Please fill out both fields before posting!");
        return;
      }

      // Create new comment element
      const commentDiv = document.createElement("div");
      commentDiv.classList.add("comment");
      commentDiv.innerHTML = `<strong>${name}</strong><br>${comment}`;

      // Add new comment on top
      display.appendChild(commentDiv);

      // Clear inputs
      document.getElementById("name").value = "";
      document.getElementById("comment").value = "";
    }