# CLAVE=... bash android/build.sh : arma SinFiniquito.apk con lo que haya en web/. La firma vive fuera del repo.
set -e
unset JAVA_TOOL_OPTIONS; D=$(cd "$(dirname "$0")" && pwd); H=${HERR:-/home/claude/apk}; O=$H/out; T=$H/sdk/android-15; J=$H/sdk/android-35/android.jar; rm -rf $O && mkdir -p $O/cls
$T/aapt2 compile --dir $D/res -o $O/res.zip
$T/aapt2 link -o $O/u.apk -I $J --manifest $D/AndroidManifest.xml -A $D/../web --java $O/gen $O/res.zip --auto-add-overlay
javac -source 11 -target 11 -Xlint:-options -cp $J -d $O/cls $D/src/mx/sinfiniquito/*.java
$T/d8 --min-api 26 --lib $J --output $O $(find $O/cls -name '*.class')
(cd $O && zip -q u.apk classes.dex); $T/zipalign -f 4 $O/u.apk $O/a.apk
[ -f $H/llave.jks ] || keytool -genkeypair -keystore $H/llave.jks -storepass $CLAVE -keypass $CLAVE -alias b -keyalg RSA -keysize 2048 -validity 12000 -dname "CN=Sin Finiquito"
$T/apksigner sign --ks $H/llave.jks --ks-pass pass:$CLAVE --out $H/SinFiniquito.apk $O/a.apk
$T/apksigner verify $H/SinFiniquito.apk && $T/aapt2 dump badging $H/SinFiniquito.apk | grep -E "^package|launchable|targetSdk|application-label:|uses-perm"; ls -la $H/SinFiniquito.apk
