export function renderprojects(){
    document.querySelector('#app').innerHTML=/*html*/`
    <h1 class="text-center">Projects</h1>

    <nav class="navbar navbar-expand-md navbar-dark bg-dark sticky-top">
      <div class="container-fluid">

        <div><img src="/n.png" width="30" height="40" alt=""> <img src="/w.png" width="30" height="40" alt=""><a class="navbar-brand" href="#">Peerapat</a></div>

        <button class="navbar-toggler" type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarToggle">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarToggle">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <a href="/#" class="nav-link">Home</a>
            </li>
            <li class="nav-item">
              <a href="/Skills"class="nav-link" >Skills</a>
            </li>
            <li class="nav-item">
              <a href="/projects" class="nav-link" data-link>Projects</a>
            </li>
          </ul>
        </div>
         </div>
    </nav>

    <section class="container mt-5">
      <h2 class="mb-4">My Projects</h2>

      <div class="row g-4">

        <div class="col-md-4">
          <div class="card shadow">
            <img src="/vision.jpg" class="card-img-top">
            <div class="card-body">
              <h5>Vision Test</h5>
              <p>ใช้ทดสอบสายตาเบื้องต้น</p>
              <p><strong>ใช้:</strong> HTML, CSS, JS</p>
              <a href="https://first130549-cmd.github.io/testpeerapat/" class="btn btn-dark">View More</a>
            </div>
          </div>
        </div>

        <div class="col-md-4">
          <div class="card shadow">
            <img src="/thai.jpg" class="card-img-top">
            <div class="card-body">
              <h5>เกมทายจังหวัด</h5>
              <p>ใช้ทดสอบความรู้รอบตัว</p>
              <p><strong>ใช้:</strong>  HTML, CSS, JS</p>
              <a href="https://first130549-cmd.github.io/thailand-quaetion/" class="btn btn-dark">View More</a>
            </div>
          </div>
        </div>

        <div class="col-md-4">
          <div class="card shadow">
            <img src="/project3.jpg" class="card-img-top">
            <div class="card-body">
              <h5>ผมหาโปรเจคไม่ได้T-T</h5>
              <p>...</p>
              <p><strong>ใช้:</strong> HTML, CSS, JS</p>
              <a href="#" class="btn btn-dark">View More</a>
            </div>
          </div>
        </div>

      </div>
    </section>
`}