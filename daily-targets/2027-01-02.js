module.exports = `
<p><p>
<style>
  html {
    background: #171A1D;
    * {
      color: #16C4AC;
      border: solid 40px;
      border-bottom: 0;
      margin: 44px 152px 120px 96px;
      border-radius: 9in 9in 0 0;
      height: 100px;
      * {
        position: relative;
        color: #FFE14D;
        margin: 0 -40px 0;
        left: 56px;
        top: 32px;
        scale: -1;
        & + p {
          border: 0;
          margin: 16px;
          border-radius: 9in;
          height: 42px;
          box-shadow: 56px 172px, -56px 172px, 0 114px #16C4AC, 112px 114px #16C4AC;
        }
      }
    }
  }
</style>
`;
