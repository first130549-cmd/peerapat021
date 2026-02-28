export function renderabout(){
    document.querySelector('#app').innerHTML=/*html*/`
       <h1 class="text-center">Skills</h1>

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
              <a href="/#" class="nav-link" >Home</a>
            </li>
            <li class="nav-item">
             <a href="#" class="nav-link">Skills</a>
            </li>
            <li class="nav-item">
           <a href="/projects" class="nav-link" >Projects</a>
            </li>
          </ul>
     </div>

      </div>
    </nav>

    <section class="container mt-4">
      <p class="text-start"><u><b>Skills</b></u></p>
      <p class="text-start">เล่นกีตาร์ได้นิดหน่อย</p>
      <p class="text-start">เตะบอลได้นิดนึง</p>
      <p class="text-start">เล่นเกมก็เก่งพอประมาณ</p>
      <p class="text-start">ร้องเพลงก็ได้แต่เสียงเพี้ยน</p>
      <p class="text-start">ตกปลาเก่งสุดยอด</p>
    
    <h2 class="mt-5">Education</h2>
      <table class="table table-bordered">
        <thead>
          <tr>
            <th>ปี 2569</th>
            <th>สถานศึกษา</th>
            <th>วุฒิ</th>
            <th>เกรดเฉลี่ย</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>2568 - ปัจจุบัน</td>
            <td>วิทยาลัยเทคนิคมหาสารคาม</td>
            <td>ปวส. เทคโนโลยีคอมพิวเตอร์</td>
            <td>2.84</td>
          </tr>
        </tbody>
      </table>
    </section>
  
`};