module.exports = `
<p><p><p><p><p>
<style>
  * {
    background: #AACEBF;
    * {
      background: #C93D47;
      border-radius: 9in;
      margin: 40px 190px 40px 110px;
      * {
        position: fixed;
        inset: 130px -95px 0 0;
        & + * {
          border-radius: 0 9in 9in 0;
          background: #F8F9FA;
          inset: 130px -95px 0 50vh;
          & + * {
            border-radius: 10px;
            inset: 0 -5vh 180px;
            & + * {
              inset: 35px 10px 175px;
              border-radius: 0;
              rotate: 45deg;
              & + * {
                rotate: -45deg;
              }
            }
          }
        }
      }
    }
  }
</style>
`;
