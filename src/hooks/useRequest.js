import { useEffect, useState } from "react";

export function useRequest(load) {
  const [attempt, setAttempt] = useState(0);

  const [result, setResult] = useState({
    load: null,
    attempt: -1,
    data: null,
    loading: true,
    error: "",
  });

  // Cancel outdated requests
  useEffect(() => {
    const controller = new AbortController();

    async function runRequest() {
      try {
        const data = await load(controller.signal);

        if (!controller.signal.aborted) {
          setResult({
            load,
            attempt,
            data,
            loading: false,
            error: "",
          });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setResult({
            load,
            attempt,
            data: null,
            loading: false,
            error: error.message || "Something went wrong.",
          });
        }
      }
    }

    const timer = setTimeout(() => {
      runRequest();
    }, 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [load, attempt]);

  const isCurrent = result.load === load && result.attempt === attempt;

  function retry() {
    setAttempt((previous) => previous + 1);
  }

  return {
    data: isCurrent ? result.data : null,
    loading: isCurrent ? result.loading : true,
    error: isCurrent ? result.error : "",
    retry,
  };
}
