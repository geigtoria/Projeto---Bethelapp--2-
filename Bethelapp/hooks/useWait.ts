import { useFocusEffect } from "expo-router";
import { useCallback, useReducer } from "react";

export default function useWait<T>(promise: () => Promise<T>, initialValue: T | null = null): UseWaitReturn<T> {
  const [state, dispatch] = useReducer(actorState, {
    value: initialValue,
    loading: true,
    error: null,
  });


  const request = useCallback(async () => {
    dispatch({ type: 'reset' });
    try {
      const result = await promise();
      dispatch({ type: 'receive', payload: result });
    }
    catch (error) {
      if (error instanceof Error) {
        dispatch({ type: 'error', error });
      } else {
        dispatch({ type: 'error', error: new Error('Erro desconhecido') });
      }
    }
  }, [promise]);

  const setValue = useCallback((value: T) => {
    dispatch({ type: 'receive', payload: value });
  }, [dispatch]);

  const setWith = useCallback((updater: (current: T) => T) => {
    dispatch({ type: 'receiveWith', updater });
  }, [dispatch]);

  useFocusEffect(useCallback(() => {
    request();
  }, [request]));

  return { ...state, request, setValue, setWith };
}

type UseWaitReturn<T> = ActionState<T> & {
  request: () => Promise<void>;
  setValue: (value: T) => void;
  setWith: (updater: (current: T) => T) => void;
};

type ActionDispatch<T> =
  | { type: 'reset' }
  | { type: 'receive', payload: T }
  | { type: 'receiveWith', updater: (current: T) => T }
  | { type: 'error', error: Error }
  | { type: 'request' };

type ActionState<T> = {
  value: T | null;
  loading: boolean;
  error: Error | null;
}

function actorState<T>(currentState: ActionState<T>, action: ActionDispatch<T>): ActionState<T> {
  switch (action.type) {
    case 'reset':
      return { ...currentState, value: null, loading: true, error: null };
    case 'receive':
      return { ...currentState, value: action.payload, loading: false, error: null };
    case 'error':
      return { ...currentState, loading: false, error: action.error };
    case 'receiveWith':
      return { ...currentState, value: action.updater(currentState.value as T), loading: false, error: null };
    case 'request':
      return { ...currentState, loading: true, error: null };
    default: {
      throw new Error(`Unhandled action type`);
    }
  }
}
