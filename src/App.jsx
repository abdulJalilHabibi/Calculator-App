import Header from "./component/Header";
import Button from "./component/Button";
import Input from "./component/Input";
import { useState } from "react";

function App() {
  const [displayNum, setDispleyNum] = useState("");
  const [theme, setTheme] = useState(3);

  const themes = {
    1: {
      mainBg: "bg-[#3B4664]",
      keypadBg: "bg-[#252D44]",
      screenBg: "bg-[#181F32]",
      delColor: "bg-[#647299]",
      equality: "bg-[#D13F30]",
      toggle: "bg-[#D43D34]",
      headerText: "text-white",
      btnColor: "text-black",
      inputText: "text-white",
      btnBackgroundColor: "bg-[#EAE3DB]",
      toggleBackground: "bg-[#262C43]",
    },

    2: {
      mainBg: "bg-[#E6E6E6]",
      keypadBg: "bg-[#D3CDCD]",
      screenBg: "bg-[#EEEEEE]",
      delColor: "bg-[#388187]",
      equality: "bg-[#C85401]",
      toggle: "bg-[#C85401]",
      toggleBackground: "bg-[#D3CDCD]",
      headerText: "text-black",
      btnColor: "text-black",
      inputText: "text-black",
      btnBackgroundColor: "bg-[#E5E4E0]",
    },

    3: {
      mainBg: "bg-[#17062A]",
      keypadBg: "bg-[#1E0836]",
      screenBg: "bg-[#1E0836]",
      equality: "bg-[#00DECF]",
      delColor: "bg-[#56077C]",
      toggle: "bg-[#00DFD3]",
      headerText: "text-[#FFE337]",
      btnColor: "text-[#FFE337]",
      inputText: "text-[#FFE337]",
      btnBackgroundColor: "bg-[#321B51]",
      toggleBackground: "bg-[#1E0733]",
    },
  };
  const currentTheme = themes[theme];

  return (
    <div
      className={`${currentTheme.mainBg}  min-h-screen flex justify-center items-center flex-col `}
    >
      <div className=" w-full max-w-[400px] px-4 ">
        <Header setTheme={setTheme} theme={theme} currentTheme={currentTheme} />
        <Input displayNum={displayNum} currentTheme={currentTheme} />
        <Button
          displayNum={displayNum}
          setDispleyNum={setDispleyNum}
          currentTheme={currentTheme}
        />
      </div>
    </div>
  );
}

export default App;
