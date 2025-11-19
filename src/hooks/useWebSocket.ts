import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { wsService } from '@/services/websocket';
import { updateToken, setConnected } from '@/store/slices/tokenSlice';

export const useWebSocket = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    wsService.connect();

    const unsubscribeMessage = wsService.onMessage((data) => {
      if (data.type === 'tokenUpdate') {
        dispatch(updateToken(data.payload));
      }
    });

    const unsubscribeConnection = wsService.onConnection(() => {
      dispatch(setConnected(true));
    });

    const unsubscribeError = wsService.onError(() => {
      dispatch(setConnected(false));
    });

    return () => {
      unsubscribeMessage();
      unsubscribeConnection();
      unsubscribeError();
      wsService.disconnect();
    };
  }, [dispatch]);
};
