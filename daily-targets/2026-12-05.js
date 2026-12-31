module.exports = `
<p><p>
<style>
  * {
    background: #3A2568;
    color: #3A2568;
    * {
      background:#9D92C8;
      margin: 10px;
      * {
        height: 100px;
        margin: 0 230px 0 0;
        box-shadow: inset -110px -60px;
        -webkit-box-reflect: right 80px;
        & + * {
          margin-top: 80px;
          scale: 1 -1;
        }
      }
    }
  }
</style>
`;
