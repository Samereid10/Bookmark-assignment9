let siteName = document.getElementById("siteName");
let siteURL = document.getElementById("siteURL");
let bookmarkList = document.getElementById("bookmarkList");

    let bookmarks = [];

    // Load from localStorage
    window.onload = function () {
      if (localStorage.getItem("bookmarks")) {
        bookmarks = JSON.parse(localStorage.getItem("bookmarks"));
        displayBookmarks();
      }
    };

    function validate() {
      let nameValid = siteName.value.trim().length >= 3;
      let urlValid = /^(https?:\/\/)?([\w-]+\.)+[\w]{2,}(\/.*)?$/.test(siteURL.value.trim());
      return nameValid && urlValid;
    }

    function addBookmark() {
      if (!validate()) {
        let modal = new bootstrap.Modal(document.getElementById('validationModal'));
        modal.show();
        return;
      }

      let bookmark = {
        name: siteName.value,
        url: siteURL.value.startsWith("http") ? siteURL.value : "https://" + siteURL.value
      };

      bookmarks.push(bookmark);
      localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
      displayBookmarks();

      siteName.value = "";
      siteURL.value = "";
    }

    function displayBookmarks() {
      bookmarkList.innerHTML = "";
      bookmarks.forEach((bm, index) => {
        bookmarkList.innerHTML += `
          <tr>
            <td>${index + 1}</td>
            <td>${bm.name}</td>
            <td><a href="${bm.url}" target="_blank" class="btn btn-success w-50 btn-sm">Visit</a></td>
            <td><button class="btn btn-danger w-50 btn-sm" onclick="deleteBookmark(${index})">Delete</button></td>
          </tr>
        `;
      });
    }

    function deleteBookmark(index) {
      bookmarks.splice(index, 1);
      localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
      displayBookmarks();
    }