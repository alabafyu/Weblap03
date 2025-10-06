<html>
    <head>
        <title>Validate</title>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
        <script language="JavaScript">

            function getValue(id) { 
            return document.getElementById(id).value.trim(); }
                        
            // Hiển thị lỗi 
            function showError(key, mess) {
            }
            document.getElementById(key + '_error').innerHTML = mess;
            // kiểm tra lỗi 
            function validate() { 
            var flag = true;
            
            var Mã số sinh Viên = getValue('mã số sinh viên');
            if (username == '' || mã số sinh viên.length < 5 || !/^[a-zA-Z0-9]+$/.test(mã số sinh viên)) {
                flag = false;
            showError('mã số sinh viên', 'Vui lòng kiểm tra lại mã số sinh viên'); 
            }
            // 2. password 
            var password = getValue('Họ và tên');
            var repassword = getValue('repassword');
            if (password == '' || Họ và tên.length < 15) {
                flag = false;
            showError('Họ và tên', 'Vui lòng kiểm tra lại họ và tên'); 
            }
            
            return flag; 
        }
        </script>
    </head>
    <body>
        <form>
            <table border="1" cellpadding="10">
                <tr><th colspan="2" style="text-align: center;"><h4>Đăng ký</h4></th></tr>
                <tr>
                    <td>Tên đăng nhập: </td>
                    <td>
                        <input type="text" id="username" name="username" value="" />
                        <span id="username_error"></span>
                    </td>
                </tr>
                <tr>
                    <td>Mật khẩu: </td>
                    <td>
                        <input type="text" id="password" name="password" value="" />
                        <span id="password_error"></span>
                    </td>
                </tr>
                <tr>
                    <td>Nhập lại mật khẩu: </td>
                    <td>
                        <input type="text" id="repassword" name="repassword" value="" />
                        <span id="repassword_error"></span>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <input type="submit" onclick="return validate();" id="btn" name="btn"
                            value="Đăng ký" />
                    </td>
                </tr>
            </table>
        </form>
    </body>
</html>
