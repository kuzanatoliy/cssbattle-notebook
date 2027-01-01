module.exports = `
<p>
<style>
  * {
    background: #A9DCEF;
    * {
      background: repeating-linear-gradient(var(--c) 0px, var(--c) 50px, 0, var(--t, transparent) 100px);
      border-radius: 9in;
      margin: 50px 120px 50px 80px;
      --c: #14304D;
      * {
        margin: 0;
        position: relative;
        height: 200px;
        --c: transparent;
        --t: #E8463C;
        left: 40px;
      }
    }
  }
</style>
`;
