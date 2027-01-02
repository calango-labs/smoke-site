---
title: Smoke.Networking
description: "Public types in Smoke.Networking: 29."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`ConnectCredentials`](/reference/smoke-networking/connectcredentials/) (class): What a client proves when it connects, and whom it expects to reach.
- [`ConnectToken`](/reference/smoke-networking/connecttoken/) (class): Issues connect tokens.
- [`ConnectTokenAuthenticator`](/reference/smoke-networking/connecttokenauthenticator/) (class): Accepts the tokens of ConnectToken.Issue, each once.
- [`IDatagramTransport`](/reference/smoke-networking/idatagramtransport/) (interface): Carries datagrams for a NetworkServer or a NetworkClient.
- [`INetworkAuthenticator`](/reference/smoke-networking/inetworkauthenticator/) (interface): Decides which clients a NetworkServer accepts.
- [`IPredictionSimulation<TInput, TState>`](/reference/smoke-networking/ipredictionsimulation-2/) (interface): The movement rules of a predicted player, shared by PredictionServer&lt;TInput, TState> and PredictionClient&lt;TInput, TState>.
- [`NetworkAddress`](/reference/smoke-networking/networkaddress/) (struct): Identifies a peer of an IDatagramTransport.
- [`NetworkClient`](/reference/smoke-networking/networkclient/) (class): Connects to a NetworkServer, over UDP unless given another transport.
- [`NetworkClientState`](/reference/smoke-networking/networkclientstate/) (enum)
- [`NetworkDelivery`](/reference/smoke-networking/networkdelivery/) (enum): How a message travels.
- [`NetworkDisconnectReason`](/reference/smoke-networking/networkdisconnectreason/) (enum)
- [`NetworkEntityId`](/reference/smoke-networking/networkentityid/) (struct): Names a replicated entity on the server and its clients.
- [`NetworkEntityState`](/reference/smoke-networking/networkentitystate/) (struct): The newest state a client received for an entity, without interpolation.
- [`NetworkEvent`](/reference/smoke-networking/networkevent/) (struct): Something that happened on a server or client, read with TryReceive.
- [`NetworkEventType`](/reference/smoke-networking/networkeventtype/) (enum)
- [`NetworkOptions`](/reference/smoke-networking/networkoptions/) (class): Settings shared by a NetworkServer and its NetworkClients.
- [`NetworkPlayer`](/reference/smoke-networking/networkplayer/) (struct): Who a connected client is, as the server's INetworkAuthenticator established.
- [`NetworkServer`](/reference/smoke-networking/networkserver/) (class): Accepts clients and exchanges messages with them, over UDP unless given another transport.
- [`NetworkServerKey`](/reference/smoke-networking/networkserverkey/) (class): A server's long-term P-256 key.
- [`PredictedPose`](/reference/smoke-networking/predictedpose/) (struct): Where to draw a predicted entity.
- [`PredictionClient<TInput, TState>`](/reference/smoke-networking/predictionclient-2/) (class): Predicts the local player of a NetworkClient so that it responds without waiting for the server.
- [`PredictionOptions`](/reference/smoke-networking/predictionoptions/) (class): Settings of a PredictionServer&lt;TInput, TState> and its clients.
- [`PredictionServer<TInput, TState>`](/reference/smoke-networking/predictionserver-2/) (class): Simulates the players of a NetworkServer from the inputs their clients send.
- [`ReplicationClient`](/reference/smoke-networking/replicationclient/) (class): Holds the entities a ReplicationServer sends to a NetworkClient.
- [`ReplicationEvent`](/reference/smoke-networking/replicationevent/) (struct): An entity that appeared or disappeared on a client.
- [`ReplicationEventType`](/reference/smoke-networking/replicationeventtype/) (enum)
- [`ReplicationOptions`](/reference/smoke-networking/replicationoptions/) (class): Settings of a ReplicationServer and its ReplicationClients.
- [`ReplicationServer`](/reference/smoke-networking/replicationserver/) (class): Replicates entities to the clients of a NetworkServer.
- [`UdpDatagramTransport`](/reference/smoke-networking/udpdatagramtransport/) (class): A non-blocking UDP socket, the transport that NetworkServer and NetworkClient use by default.
