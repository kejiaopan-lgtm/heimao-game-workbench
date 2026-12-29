#import <Cocoa/Cocoa.h>
#import <WebKit/WebKit.h>
@interface V4Harness : NSObject<NSApplicationDelegate,WKUIDelegate,WKScriptMessageHandler,WKNavigationDelegate>
@property(strong) NSWindow *win;
@property(strong) WKWebView *wv;
@property(strong) NSString *testPath;
@property(strong) NSString *outPath;
@property(strong) NSString *shotPath;
@end
@implementation V4Harness
-(BOOL)applicationShouldTerminateAfterLastWindowClosed:(NSApplication*)app{return YES;}
-(void)applicationDidFinishLaunching:(NSNotification*)note{
 NSArray *args=NSProcessInfo.processInfo.arguments;
 NSString *htmlPath=args[1],*testPath=args[2],*dataPath=args[3],*outPath=args[4];
 self.testPath=testPath;self.outPath=outPath;
 self.shotPath=args.count>5&&![args[5] isEqualToString:@"-"]?args[5]:nil;
 NSString *json=@"";
 if(![dataPath isEqualToString:@"-"])json=[NSString stringWithContentsOfFile:dataPath encoding:NSUTF8StringEncoding error:nil]?:@"";
 NSString *b64=[[json dataUsingEncoding:NSUTF8StringEncoding] base64EncodedStringWithOptions:0]?:@"";
 NSString *html=[NSString stringWithContentsOfFile:htmlPath encoding:NSUTF8StringEncoding error:nil];
 WKWebViewConfiguration *config=[WKWebViewConfiguration new];
 [config.userContentController addScriptMessageHandler:self name:@"studio"];
 NSString *script=[NSString stringWithFormat:@"window.storage={val:'%@',getItem(){return this.val?new TextDecoder().decode(Uint8Array.from(atob(this.val),c=>c.charCodeAt(0))):null},setItem(k,data){this.val=btoa(unescape(encodeURIComponent(data)))}}",b64];
 [config.userContentController addUserScript:[[WKUserScript alloc]initWithSource:script injectionTime:WKUserScriptInjectionTimeAtDocumentStart forMainFrameOnly:YES]];
 self.win=[[NSWindow alloc]initWithContentRect:NSMakeRect(0,0,1320,880) styleMask:15 backing:NSBackingStoreBuffered defer:NO];
 self.win.releasedWhenClosed=NO;self.win.title=@"黑猫的游戏研发台 · 演示";
 self.wv=[[WKWebView alloc]initWithFrame:self.win.contentView.bounds configuration:config];
 self.wv.UIDelegate=self;self.wv.navigationDelegate=self;self.win.contentView=self.wv;
 [self.win center];self.win.level=NSFloatingWindowLevel;[self.win makeKeyAndOrderFront:nil];[NSApp activateIgnoringOtherApps:YES];
 [self.wv loadHTMLString:html baseURL:nil];
}
-(void)userContentController:(WKUserContentController*)c didReceiveScriptMessage:(WKScriptMessage*)m{
}
-(void)webView:(WKWebView*)wv didFinishNavigation:(WKNavigation*)nav{
 NSString *test=[NSString stringWithContentsOfFile:self.testPath encoding:NSUTF8StringEncoding error:nil];
 NSString *src=[NSString stringWithFormat:@"return await (async()=>{\n%@\n})()",test];
 [wv callAsyncJavaScript:src arguments:@{} inFrame:nil inContentWorld:WKContentWorld.pageWorld completionHandler:^(id result,NSError *err){
  NSString *out=err?[@"ERROR: " stringByAppendingString:err.localizedDescription]:(result?:@"nil");
  [out writeToFile:self.outPath atomically:YES encoding:NSUTF8StringEncoding error:nil];
  if(self.shotPath){
   dispatch_after(dispatch_time(DISPATCH_TIME_NOW,(int64_t)(0.45*NSEC_PER_SEC)),dispatch_get_main_queue(),^{
    WKSnapshotConfiguration *sc=[WKSnapshotConfiguration new];
    [wv takeSnapshotWithConfiguration:sc completionHandler:^(NSImage *image,NSError *e){
     if(image){NSBitmapImageRep *rep=[[NSBitmapImageRep alloc]initWithData:[image TIFFRepresentation]];NSData *png=[rep representationUsingType:NSBitmapImageFileTypePNG properties:@{}];[png writeToFile:self.shotPath atomically:YES];}
     dispatch_async(dispatch_get_main_queue(),^{[NSApp terminate:nil];});
    }];
   });
  }else{dispatch_async(dispatch_get_main_queue(),^{[NSApp terminate:nil];});}
 }];
}
-(void)webView:(WKWebView*)wv decidePolicyForNavigationAction:(WKNavigationAction*)a decisionHandler:(void(^)(WKNavigationActionPolicy))done{
 NSURL *u=a.request.URL;if([u.absoluteString isEqual:@"about:blank"]||(a.targetFrame&&!a.targetFrame.mainFrame&&[u.absoluteString isEqual:@"about:srcdoc"])){done(WKNavigationActionPolicyAllow);return;}
 done(WKNavigationActionPolicyCancel);
}
-(void)webView:(WKWebView*)wv runJavaScriptConfirmPanelWithMessage:(NSString*)s initiatedByFrame:(WKFrameInfo*)f completionHandler:(void(^)(BOOL))done{done(YES);}
-(void)webView:(WKWebView*)wv runJavaScriptAlertPanelWithMessage:(NSString*)s initiatedByFrame:(WKFrameInfo*)f completionHandler:(void(^)(void))done{done();}
-(void)webView:(WKWebView*)wv runOpenPanelWithParameters:(WKOpenPanelParameters*)p initiatedByFrame:(WKFrameInfo*)f completionHandler:(void(^)(NSArray<NSURL*>*))done{done(nil);}
@end
#include <unistd.h>
int main(){@autoreleasepool{NSApplication *a=NSApplication.sharedApplication;V4Harness *d=[V4Harness new];a.delegate=d;alarm(180);[a run];}return 0;}
