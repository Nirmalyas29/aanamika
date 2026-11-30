(function (AN) {
  const { useEffect, useState } = React;

  function useAsync(fn, deps) {
    const [state, setState] = useState({ data: null, loading: true, error: null });
    useEffect(() => {
      let live = true;
      setState((s) => ({ data: s.data, loading: true, error: null }));
      fn().then(
        (data) => live && setState({ data, loading: false, error: null }),
        (error) => live && setState({ data: null, loading: false, error })
      );
      return () => { live = false; };
    }, deps || []);
    return state;
  }

  AN.useAsync = useAsync;
})(window.AN);
