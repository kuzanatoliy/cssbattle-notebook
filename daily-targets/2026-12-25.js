module.exports = `
<style>
  * {
    background: repeating-conic-gradient(#2B3A67 0 45deg, var(--c, #E94F37) 45deg 90deg);
    margin: 40px 90px;
    border-radius: 9in;
    box-shadow: 0 0 0 var(--s, 50vw) #DCE8E4;
    * {
      --s: 30px;
      margin: 90px;
      --c: #2B3A67;
    }
  }
</style>
`;
