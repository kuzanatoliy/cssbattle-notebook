module.exports = `
<dl><dl><p>
<style>
  * {
    background: #1D1436;
    * {
      border: solid 10px #1D1436;
      background: conic-gradient(#1D1436 0 90deg, var(--c, #61E8C4) 90deg);
      margin: 30px 80px;
      border-radius: 9in;
      padding: 25px;
      * {
        --c: #F7F4FF;
        margin: 0;
        scale: -1;
        * {
          --c: #CB6182;
          * {
            padding: 5px;
            --c: #1D1436;
          }
        }
      }
    }
  }
</style>
`;
