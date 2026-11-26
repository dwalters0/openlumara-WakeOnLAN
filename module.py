import core
#import core.api.APIClient as api
import channels.webui.api as webui
import socket

class WolModule(core.module.Module):
    """
    wake on lan button in menu
    """
    category = "utilities"
    settings = {
        "mac":{
            "description":"the mac you wanna wake up",
            "default":"00"
        },
        "broadcast":{
            "description":"the subnet you want the WOL on",
            "default":"192.168.1.255"
        },
        "port":{
            "description":"the port you want the WOL on",
            "default":9
        }
    }

    async def on_ready(self):
        pass



    @webui.route("wol", method="POST")
    async def _wol(self, body=None, query=None):
        MAC = self.config.get("mac", default=0)
        BROADCAST = self.config.get("BROADCAST", default="192.168.1.255")
        PORT = int(self.config.get("PORT", default=9))

        mac = bytes.fromhex(MAC.replace(":", ""))
        packet = b"\xff" * 6 + mac * 16

        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
            sock.setsockopt(socket.SOL_SOCKET, socket.SO_BROADCAST, 1)
            sock.sendto(packet, (BROADCAST, PORT))
        #await api.connect()
        return """{"OK":"OK"}"""
