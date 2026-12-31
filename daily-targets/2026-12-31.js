module.exports = `
<dl><p></dl><dl><p></p>
<style>
  * * {
    background: var(--b, #FBE8E0);
    margin: 80px 60px;
    * {
      --b: #E0477D;
      float: left;
      padding: 28px;
      margin: 10px;
      border-radius: 9in 0 9in 9in;
      * {
        padding: 22px;
        --b: #3B2C85;
        border-radius: 9in;
      }
      & + * {
        --b: #3B2C85;
        scale: -1;
        * {
          --b: #E0477D;
        }
      }
    }
  }
</style>
`;
