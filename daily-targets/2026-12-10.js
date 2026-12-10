module.exports = `
<dl><p><p></dl><dl a><p><p>
<style>
  * * {
    background: #FADE8B;
    margin: 0;
    [a] {
      scale: -1;
    }
    * {
      height: 120px;
      margin: 0 0 60px;
      p {
        float: right;
        border: solid #469DBA;
        border-width: 0 0 0 30px;
        margin: 0 150px 0 0;
        & + p {
          border-width: 30px 30px 0 30px;
          border-radius: 9in 9in 0 0;
          height: 50px;
          width: 100px;
          margin: 40px -30px;
        }
      }
    }
  }
</style>
`;
