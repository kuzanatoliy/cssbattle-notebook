module.exports = `
<p a><p><p>
<style>
  * {
    background: #355070;
    * {
      background: #6D597A;
      margin: 200px 0 0;
      [a] {
        border-radius: 9in 9in 0 0;
      }
      * {
        background: #EAAC8B;
        height: 80px;
        margin: 0 120px 15px;
        position: relative;
        top: -80px;
        & + p {
          height: 8px;
          margin: 0 140px 12px;
          & + p {
            margin: 0 160px;
          }
        }
      }
    }
  }
</style>
`;
