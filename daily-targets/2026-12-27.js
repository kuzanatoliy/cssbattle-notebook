module.exports = `
<p><p><p><p>
<style>
  * {
    background: #DCE8E4;
    margin: 45px 25px;
    p {
      background: #D4AF89;
      padding: 20px 0;
      border-radius: 9in;
      margin: 40px;
      & + p + p {
        background: linear-gradient(#5B2A86 130px, 0, #D4AF89 170px, 0, #5B2A86);
        float: left;
        padding: 110px 20px;
        position: relative;
        top: -250px;
        left: 50px;
        & + p {
          left: 10px;
          scale: -1;
        }
      }
    }
  }
</style>
`;
