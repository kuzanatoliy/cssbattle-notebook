module.exports = `
<p><p><p>
<style>
  * {
    background: #73729C;
    * {
      background: #4D4C69;
      margin: 270px 100px 10px;
      border-radius: 50%;
      * {
        position: fixed;
        inset: -220px 0 40px;
        background: #F8FAFC;
        color: #F8FAFC;
        box-shadow: inset 0 55vw 0 -25vw #BAE6FD;
        & + * {
          inset: 0 90px;
          background: #4D4C69;
          box-shadow: 30px -191px, -30px -191px, 60px -131px, -60px -131px;
          & + * {
            background: #58A475;
            border-radius: 0;
            inset: -180px 65px 100px;
            clip-path: polygon(50% 0, 100% 100%, 0 100%);
          }
        }
      }
    }
  }
</style>
`;
