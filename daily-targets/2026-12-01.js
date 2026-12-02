module.exports = `
<p><p>
<style>
  * {
    background: #B0BFDA;
    * {
      background: #323A6F;
      margin: 50px 100px;
      scale: -1 1;
      * {
        background: #DCD281;
        float: left;
        height: 200px;
        width: 60px;
        margin: 0;
        & + * {
          margin: 40px 0 0 40px;
          height: 160px;
          width: 100px;
        }
      }
    }
  }
</style>
`;
