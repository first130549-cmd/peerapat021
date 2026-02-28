export function renderhome() {
  document.querySelector('#app').innerHTML=/*html*/`
    
    <h1 class="text-center">Home</h1>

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
              <a href="#" class="nav-link" data-link>Home</a>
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

    <section class="container mt-4">
      <p class="text-start"><u><b>นาย ภีรภัทร สีนอ</b></u></p>
      <p class="text-start">อายุ 19 ปี</p>
      <p class="text-start">ส่วนสูง 173 ซม.</p>
      <p class="text-start">น้ำหนัก 65 กก.</p>
      <p class="text-start">กำลังศึกษาอยู่วิทยาลัยเทคนิคมหาสารคาม</p>
      <p class="text-start">สาขาเทคโลยีคอมพิวเตอร์</p>
      <p class="text-start">จุดเด่น เรียนรู้ไว กล้าแสดงออก</p>

      <div class="text-center">
        <img src="/profile.jpg"
             class="rounded"
             width="200"
             height="260"
             alt="profile">
      </div>

      <p class="text-start">Facebook : Jao'Fist Kub</p>
      <p class="text-start">line : id=first.peerapat</p>
      <p class="text-start">email : first130549@gmail.com</p>
    </section>
  `;
}