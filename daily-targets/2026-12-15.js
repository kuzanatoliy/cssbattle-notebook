module.exports = `
<p><p>
<style>
  * {
    background: #668884;
    body {
      background: radial-gradient(circle, #668884 20px, 0, #E3D696);
      margin: 40px 30px;
      * {
        float: left;
        padding: 60px;
        margin: 50px 0;
        -webkit-box-reflect: var(--r, right 25vw);
        & + p {
          margin: 0 20px;
          padding: 40px 30px;
          --r: below 60px;
        }
      }
    }
  }
</style>
`;
