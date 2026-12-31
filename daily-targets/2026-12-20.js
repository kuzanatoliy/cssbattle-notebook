module.exports = `
<p c><p>
<style>
  * {
    background: #E9D8A6;
    [c] {
      clip-path: polygon(50% -30%, 100% 100%, 0 100%);
    }
    body {
      background: #CA6702;
      margin: 50px 120px;
      border-radius: 20px;
      padding: 40px 50px;
      p {
        position: fixed;
        background: #001219;
        padding: 65px 30px;
        margin: 0;
        & + p {
          padding: 30px;
          border-radius: 9in;
        }
      }
    }
  }
</style>
`;
