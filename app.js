const container = document.getElementById("container");
    const message = document.getElementById("message");

    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => {
        if (!response.ok) {
          throw new Error("Error fetching users");
        }
        return response.json();
      })
      .then(data => {
        message.style.display = "none";

        data.forEach(user => {
          container.innerHTML += `
            <div class="card">
              <h2>${user.name}</h2>
              <p><strong>Username:</strong> ${user.username}</p>
              <p><strong>Email:</strong> ${user.email}</p>
              <p><strong>Phone:</strong> ${user.phone}</p>
              <p><strong>Website:</strong> ${user.website}</p>
              <p><strong>Company:</strong> ${user.company.name}</p>
            </div>
          `;
        });
      })
      .catch(error => {
        message.innerHTML = "Failed to load users!";
      });



      