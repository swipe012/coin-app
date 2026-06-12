type TradeHandler = (

  data: any
) => void;

// =====================
// 웹소켓 인스턴스
// =====================

let socket:
  WebSocket | null =
    null;

// =====================
// 재연결 상태
// =====================

let reconnecting =
  false;

let reconnectTimer:
  any = null;

// =====================
// ping
// =====================

let heartbeatTimer:
  any = null;

// =====================
// 연결
// =====================

export function connectUpbitSocket(

  markets: string[],

  onTrade:
    TradeHandler
) {

  // 중복 연결 방지
  if (

    socket &&

    socket.readyState ===
      WebSocket.OPEN
  ) {

    return;
  }

  console.log(
    "업비트 WS 연결 시도"
  );

  socket =
    new WebSocket(

      "wss://api.upbit.com/websocket/v1"
    );

  // =====================
  // 연결 성공
  // =====================

  socket.onopen =
    () => {

      console.log(
        "WS 연결 성공"
      );

      reconnecting =
        false;

      const payload = [

        {

          ticket:
            "ai-trader",
        },

        {

          type:
            "ticker",

          codes:
            markets,
        },
      ];

      socket?.send(

        JSON.stringify(
          payload
        )
      );

      startHeartbeat();
    };

  // =====================
  // 메시지
  // =====================

  socket.onmessage =
    async (
      event
    ) => {

      try {

        const text =
          await event.data.text();

        const data =
          JSON.parse(
            text
          );

        onTrade(
          data
        );
      }

      catch (
        err
      ) {

        console.log(
          "WS 데이터 오류",
          err
        );
      }
    };

  // =====================
  // 에러
  // =====================

  socket.onerror =
    (
      err
    ) => {

      console.log(
        "WS 오류",
        err
      );
    };

  // =====================
  // 종료
  // =====================

  socket.onclose =
    () => {

      console.log(
        "WS 종료"
      );

      stopHeartbeat();

      socket =
        null;

      reconnect(
        markets,

        onTrade
      );
    };
}

// =====================
// 재연결
// =====================

function reconnect(

  markets: string[],

  onTrade:
    TradeHandler
) {

  if (
    reconnecting
  ) {

    return;
  }

  reconnecting =
    true;

  console.log(
    "WS 재연결 시작"
  );

  reconnectTimer =
    setTimeout(
      () => {

        connectUpbitSocket(

          markets,

          onTrade
        );
      },

      5000
    );
}

// =====================
// heartbeat
// =====================

function startHeartbeat() {

  stopHeartbeat();

  heartbeatTimer =
    setInterval(
      () => {

        if (

          socket &&

          socket.readyState ===
            WebSocket.OPEN
        ) {

          socket.send(
            "ping"
          );

          console.log(
            "WS ping"
          );
        }
      },

      20000
    );
}

function stopHeartbeat() {

  if (
    heartbeatTimer
  ) {

    clearInterval(

      heartbeatTimer
    );
  }
}