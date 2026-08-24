document.addEventListener('DOMContentLoaded', () => {
  const loginSection = document.getElementById('loginSection');
  const dashboardSection = document.getElementById('dashboardSection');
  
  const loginForm = document.getElementById('loginForm');
  const loginBtn = document.getElementById('loginBtn');
  const loginError = document.getElementById('loginError');
  const logoutBtn = document.getElementById('logoutBtn');

  const createProjectForm = document.getElementById('createProjectForm');
  const createBtn = document.getElementById('createBtn');
  const uploadStatus = document.getElementById('uploadStatus');
  const projectList = document.getElementById('projectList');

  auth.onAuthStateChanged((user) => {
    if (user) {
      loginSection.classList.add('hidden');
      dashboardSection.classList.remove('hidden');
      loadProjects();
    } else {
      loginSection.classList.remove('hidden');
      dashboardSection.classList.add('hidden');
    }
  });

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    loginBtn.innerHTML = 'Loading...';
    
    auth.signInWithEmailAndPassword(email, password)
      .then(() => {
        loginError.classList.add('hidden');
        loginBtn.innerHTML = 'Masuk';
      })
      .catch((error) => {
        loginError.innerText = error.message;
        loginError.classList.remove('hidden');
        loginBtn.innerHTML = 'Masuk';
      });
  });

  logoutBtn.addEventListener('click', () => auth.signOut());

  function loadProjects() {
    db.collection('projects').orderBy('createdAt', 'desc').onSnapshot((snapshot) => {
      projectList.innerHTML = '';
      if (snapshot.empty) {
        projectList.innerHTML = 'Belum ada proyek.';
        return;
      }
      
      snapshot.forEach((doc) => {
        const data = doc.data();
        const card = document.createElement('div');
        card.className = 'bg-white p-5 rounded-2xl border border-slate-200 shadow-sm mb-4';
        card.innerHTML = '<h3>' + data.name + ' (ID: ' + doc.id + ')</h3>' +
                         '<p>Password: ' + data.password + '</p>' +
                         '<p>Pages: ' + (data.pages ? data.pages.length : 0) + '</p>' +
                         '<a href=\"viewer.html?id=' + doc.id + '\" target=\"_blank\" class=\"text-blue-500\">Buka Viewer</a> | ' +
                         '<button onclick=\"deleteProject(\'' + doc.id + '\')\" class=\"text-red-500\">Hapus</button>';
        projectList.appendChild(card);
      });
    });
  }

  window.deleteProject = function(id) {
    if(confirm('Yakin ingin menghapus proyek ini?')) {
      db.collection('projects').doc(id).delete();
    }
  }

  createProjectForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('projId').value.trim().toLowerCase();
    const name = document.getElementById('projName').value;
    const password = document.getElementById('projPassword').value;
    const files = document.getElementById('projImages').files;

    if (!id || !name || !password || files.length === 0) return;

    createBtn.disabled = true;
    createBtn.innerHTML = 'Mengunggah...';
    uploadStatus.classList.remove('hidden');
    
    try {
      const pageUrls = [];
      const fileArray = Array.from(files).sort((a, b) => a.name.localeCompare(b.name));

      for (let i = 0; i < fileArray.length; i++) {
        const file = fileArray[i];
        const storageRef = storage.ref('projects/' + id + '/' + file.name);
        await storageRef.put(file);
        const url = await storageRef.getDownloadURL();
        pageUrls.push(url);
      }
      
      await db.collection('projects').doc(id).set({
        name: name,
        password: password,
        pages: pageUrls,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });

      uploadStatus.innerText = 'Selesai!';
      createProjectForm.reset();
    } catch (error) {
      uploadStatus.innerText = 'Gagal: ' + error.message;
    } finally {
      createBtn.disabled = false;
      createBtn.innerHTML = 'Buat & Upload';
    }
  });
});
