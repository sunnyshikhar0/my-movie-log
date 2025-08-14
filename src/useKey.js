import { useEffect } from "react";

export function useKey(key, actions) {

  // Effect to handle keydown events
  useEffect(
    function () {
      function callback(e) {
        if (e.code.toLowerCase() === key.toLowerCase()) {
          actions();
        }
      }
      document.addEventListener("keydown", callback);

      return function () {
        document.removeEventListener("keydown", callback);
      };
    },
    [actions, key],
  );
}
