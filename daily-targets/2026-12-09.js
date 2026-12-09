module.exports = `
<p><p c d><p><p c b><p a><p c b><p><p c d><p>
<style>
  * {
    background: #62306D;
    [c] {
      background: #F7EC7D;
    }
    [a] {
      scale: -1 -1;
    }
    [b] {
      scale: 1 -1;
    }
    [d] {
      scale: -1 1;
    }
    * {
      background: #E38F66;
      border-radius: 9in;
      margin: 35px 85px;
      padding: 40px;
      p {
        background: #AA445F;
        float: left;
        padding: 15px;
        border-radius: 0 0 9in;
        margin: 10px;
      }
    }
  }
</style>
`;
