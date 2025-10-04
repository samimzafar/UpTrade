import RNFS from 'react-native-fs';



export function saveImageTo(name, resPath, destPath) {
  console.log('here');

  var check = false
  if (RNFS) {
    RNFS.readDir(RNFS.DocumentDirectoryPath)
      .then((result) => {
        console.log('Got result', result);
        for (let i = 0; i < result.length; i++) {
          let statResult = result[i]
          let esp_name = name
          console.log("Comparison: " + statResult.name + ", " + esp_name + " = ")
          console.log("Result: " + statResult.name.includes(esp_name))

          if (statResult.isFile() && statResult.name.includes(esp_name)) {
            check = true
            var destPath_ = RNFS.DocumentDirectoryPath + '/' + statResult.name;

            RNFS.unlink(destPath_)
              .then(() => {



                RNFS.copyFile(resPath, destPath)
                  .then((success) => {
                    console.log('file moved! + updated' + destPath);

                    // setValue(USER_IMAGE, JSON.stringify(destPath));
                    // setValue(USER_IMAGE_ID, JSON.stringify(this.state.user_id));


                    // setTimeout(function(){
                    //   //Put All Your Code Here, Which You Want To Execute After Some Delay Time.
                    // }, 5000);
                  })
                  .catch((err) => {
                    console.log("Move error")
                    console.log("moveFile Error: " + err.message);
                  });
              })
              // `unlink` will throw an error, if the item to unlink does not exist
              .catch((err) => {
                console.log("Unlink error")
                console.log(err.message);
              });
          }
        }
        if (check == false) {
          // first time image assign
          RNFS.copyFile(resPath, destPath)
            .then((success) => {
              console.log('file moved! + updated' + destPath);

            })
            .catch((err) => {
              console.log("Move error")
              console.log("moveFile Error: " + err.message);
            });
        }
      })
      .catch((err) => {
        console.log("Read error")
        console.log(err.message, err.code);
      })
  }
  else {
    console.log("RNFS issue")
  }
}

export function readProfileImgFromDir(esp_name) {
  console.log("readProfileImgFromDir")
  if (RNFS) {
    RNFS.readDir(RNFS.DocumentDirectoryPath)
      .then((result) => {
        console.log('Got result', result);
        for (let i = 0; i < result.length; i++) {
          let statResult = result[i]

          if (statResult.isFile() && statResult.name.includes(esp_name)) {
            console.log('User has image', statResult);
            return statResult.path

          }
        }
      })
      .catch((err) => {
        console.log(err.message, err.code);
      })
  }
  else {
    console.log("RNFS issue")
  }
}