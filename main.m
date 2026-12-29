#import <Cocoa/Cocoa.h>
#import <WebKit/WebKit.h>
@interface Studio:NSObject<NSApplicationDelegate,WKUIDelegate,WKScriptMessageHandler,WKNavigationDelegate>
@property(strong) NSWindow *win;
@property(strong) NSURL *file;
@end
@implementation Studio
-(BOOL)applicationShouldTerminateAfterLastWindowClosed:(NSApplication*)app{return YES;}
-(void)applicationDidFinishLaunching:(NSNotification*)note {
 NSMenu *main=[NSMenu new];NSApp.mainMenu=main;
 NSMenu *app=[NSMenu new];[main addItemWithTitle:@"黑猫的游戏研发台" action:nil keyEquivalent:@""].submenu=app;
 [app addItemWithTitle:@"退出黑猫的游戏研发台" action:@selector(terminate:) keyEquivalent:@"q"];
 NSMenu *edit=[NSMenu new];[main addItemWithTitle:@"编辑" action:nil keyEquivalent:@""].submenu=edit;
 for(NSArray *r in @[@[@"撤销",@"undo:",@"z"],@[@"剪切",@"cut:",@"x"],@[@"复制",@"copy:",@"c"],@[@"粘贴",@"paste:",@"v"],@[@"全选",@"selectAll:",@"a"]])[edit addItemWithTitle:r[0] action:NSSelectorFromString(r[1]) keyEquivalent:r[2]];
 NSURL *dir=[[[NSFileManager defaultManager] URLsForDirectory:NSApplicationSupportDirectory inDomains:NSUserDomainMask].firstObject URLByAppendingPathComponent:@"游戏研发中枢"];
 [[NSFileManager defaultManager] createDirectoryAtURL:dir withIntermediateDirectories:YES attributes:nil error:nil];self.file=[dir URLByAppendingPathComponent:@"workspace.json"];
 NSRect screen=NSScreen.mainScreen.visibleFrame;
 self.win=[[NSWindow alloc] initWithContentRect:NSMakeRect(0,0,MIN(1320,screen.size.width-50),MIN(880,screen.size.height-70)) styleMask:15 backing:NSBackingStoreBuffered defer:NO];self.win.releasedWhenClosed=NO;self.win.title=@"黑猫的游戏研发台";self.win.minSize=NSMakeSize(650,480);
 WKWebViewConfiguration *config=[WKWebViewConfiguration new];
 [config.userContentController addScriptMessageHandler:self name:@"studio"];
 NSString *base=[[NSData dataWithContentsOfURL:self.file] base64EncodedStringWithOptions:0]?:@"";
 NSString *script=[NSString stringWithFormat:@"window.storage={val:'%@',getItem(){return this.val?new TextDecoder().decode(Uint8Array.from(atob(this.val),c=>c.charCodeAt(0))):null},setItem(k,data){window.webkit.messageHandlers.studio.postMessage({data})}}",base];
 [config.userContentController addUserScript:[[WKUserScript alloc]initWithSource:script injectionTime:WKUserScriptInjectionTimeAtDocumentStart forMainFrameOnly:YES]];
 WKWebView *wv=[[WKWebView alloc]initWithFrame:self.win.contentView.bounds configuration:config];wv.UIDelegate=self;wv.navigationDelegate=self;self.win.contentView=wv;
 [self.win center];[self.win makeKeyAndOrderFront:nil];[NSApp activateIgnoringOtherApps:YES];
 [wv loadHTMLString:[NSString stringWithContentsOfURL:[NSBundle.mainBundle URLForResource:@"index" withExtension:@"html"] encoding:NSUTF8StringEncoding error:nil] baseURL:nil];
}
-(void)userContentController:(WKUserContentController*)c didReceiveScriptMessage:(WKScriptMessage*)m {
 if(!m.frameInfo.mainFrame || ![m.body isKindOfClass:NSDictionary.class])return;
 NSString *source=m.body[@"market"];
 if([source isKindOfClass:NSString.class]){
 NSDictionary *urls=@{@"play":@"https://play.taptap.com/games/index.json",@"wishes":@"https://play.taptap.com/api/xd/",@"消除":@"https://www.taptap.cn/tag/%E6%B6%88%E9%99%A4",@"数独":@"https://www.taptap.cn/tag/%E6%95%B0%E7%8B%AC",@"拼图":@"https://www.taptap.cn/tag/%E6%8B%BC%E5%9B%BE",@"华容道":@"https://www.taptap.cn/tag/%E5%8D%8E%E5%AE%B9%E9%81%93",@"casual":@"https://www.taptap.cn/top/download/casual",@"unriddle":@"https://www.taptap.cn/top/download/unriddle",@"steam":@"https://store.steampowered.com/search/?tags=1664&category1=998&filter=topsellers&l=schinese&cc=cn"};
 if(!urls[source])return;
 NSMutableURLRequest *req=[NSMutableURLRequest requestWithURL:[NSURL URLWithString:urls[source]] cachePolicy:NSURLRequestReloadIgnoringLocalCacheData timeoutInterval:19];
 req.HTTPShouldHandleCookies=NO;
 if([source isEqual:@"wishes"]){req.HTTPMethod=@"POST";[req setValue:@"application/json" forHTTPHeaderField:@"Content-Type"];req.HTTPBody=[NSJSONSerialization dataWithJSONObject:@{@"op":@"wishes.list",@"sort":@"votes",@"limit":@20} options:0 error:nil];}
 WKWebView *view=m.webView;
 [[NSURLSession.sharedSession dataTaskWithRequest:req completionHandler:^(NSData *data,NSURLResponse *response,NSError *err){
 NSInteger code=[(NSHTTPURLResponse*)response statusCode];
 NSString *body=code==200&&data.length<6000000?[[NSString alloc]initWithData:data encoding:NSUTF8StringEncoding]:nil;
 NSString *why=err.localizedDescription?:[NSString stringWithFormat:@"HTTP %ld",(long)code];
 dispatch_async(dispatch_get_main_queue(),^{[view callAsyncJavaScript:@"window.marketReply(source,body,why)" arguments:@{@"source":source,@"body":body?:@"",@"why":why} inFrame:nil inContentWorld:WKContentWorld.pageWorld completionHandler:nil];});
 }] resume];return;
 }
 NSString *s=m.body[@"data"];if(![s isKindOfClass:NSString.class])return;
 NSURL *url=self.file;
 if(m.body[@"name"]){NSSavePanel *p=[NSSavePanel savePanel];p.nameFieldStringValue=[m.body[@"name"] lastPathComponent];if([p runModal]!=NSModalResponseOK)return;url=p.URL;}
 NSError *e=nil;if(m.body[@"name"]&&[m.body[@"archive"] boolValue]&&([url.pathExtension.lowercaseString isEqual:@"zip"]||[url.pathExtension.lowercaseString isEqual:@"jpg"])){NSData *zip=[[NSData alloc]initWithBase64EncodedString:s options:0];if(zip)[zip writeToURL:url options:NSDataWritingAtomic error:&e];if(e)[NSApp presentError:e];return;}[s writeToURL:url atomically:YES encoding:NSUTF8StringEncoding error:&e];if(e)[NSApp presentError:e];
}
-(void)webView:(WKWebView*)wv decidePolicyForNavigationAction:(WKNavigationAction*)a decisionHandler:(void(^)(WKNavigationActionPolicy))done{
 NSURL *u=a.request.URL;if([u.absoluteString isEqual:@"about:blank"] || (a.targetFrame && !a.targetFrame.mainFrame && [u.absoluteString isEqual:@"about:srcdoc"])){done(WKNavigationActionPolicyAllow);return;}
 if(a.navigationType==WKNavigationTypeLinkActivated&&[@[@"http",@"https"] containsObject:u.scheme])[NSWorkspace.sharedWorkspace openURL:u];done(WKNavigationActionPolicyCancel);
}
-(void)webView:(WKWebView*)wv runOpenPanelWithParameters:(WKOpenPanelParameters*)p initiatedByFrame:(WKFrameInfo*)f completionHandler:(void(^)(NSArray<NSURL*>*))done{NSOpenPanel *panel=[NSOpenPanel openPanel];done([panel runModal]==NSModalResponseOK?panel.URLs:nil);}
-(void)webView:(WKWebView*)wv runJavaScriptConfirmPanelWithMessage:(NSString*)s initiatedByFrame:(WKFrameInfo*)f completionHandler:(void(^)(BOOL))done{NSAlert *a=[NSAlert new];a.messageText=s;[a addButtonWithTitle:@"确认"];[a addButtonWithTitle:@"取消"];done([a runModal]==NSAlertFirstButtonReturn);}
-(void)webView:(WKWebView*)wv runJavaScriptAlertPanelWithMessage:(NSString*)s initiatedByFrame:(WKFrameInfo*)f completionHandler:(void(^)(void))done{NSAlert *a=[NSAlert new];a.messageText=s;[a runModal];done();}
@end
int main(){@autoreleasepool{NSApplication *a=NSApplication.sharedApplication;Studio *d=[Studio new];a.delegate=d;[a setActivationPolicy:NSApplicationActivationPolicyRegular];[a run];}return 0;}
